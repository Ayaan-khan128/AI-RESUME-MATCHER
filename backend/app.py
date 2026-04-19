

        
from flask import Flask, request, jsonify
from utils.parser import extract_skills
from flask_cors import CORS
from pymongo import MongoClient
from werkzeug.utils import secure_filename
from dotenv import load_dotenv
import os, bcrypt, jwt, datetime
from flask import send_from_directory
import json


from utils.parser import extract_text_from_file, extract_skills
from utils.jwt_auth import token_required
from model_engine import get_similarity_score

load_dotenv()

app = Flask(__name__)
CORS(app)

with open("resumes.json") as f:
    json_resumes = json.load(f)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')
@app.route("/resume/<filename>")
def get_resume(filename):
    return send_from_directory("uploads", filename)

@app.route('/')
def home():
    return jsonify({"message": "Flask backend is running successfully!"})


# MongoDB connection
client = MongoClient(os.getenv("MONGO_URI"))
db = client['ai_resume_matcher']
users = db['users']
resumes_collection = db['resumes']

# ---------- AUTH ----------
@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    if not data.get('name') or not data.get('email') or not data.get('password'):
        return jsonify({'msg': 'Please fill all details'}), 400
    if users.find_one({'email': data['email']}):
        return jsonify({'msg': 'User already exists'}), 400
    hashed = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
    users.insert_one({'name': data['name'], 'email': data['email'], 'password': hashed})
    return jsonify({'msg': 'Registered successfully'})

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    if not data.get('email') or not data.get('password'):
        return jsonify({'msg': 'Please enter email and password'}), 400
    user = users.find_one({'email': data['email']})
    if not user or not bcrypt.checkpw(data['password'].encode('utf-8'), user['password']):
        return jsonify({'msg': 'Invalid credentials'}), 401
    token = jwt.encode(
        {'email': user['email'], 'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)},
        app.config['SECRET_KEY'], algorithm='HS256'
    )
    return jsonify({'token': token})

# ---------- UPLOAD ----------
@app.route('/api/upload', methods=['POST'])
@token_required
def upload_resume(current_user):
    file = request.files['resume']
    filename = secure_filename(file.filename)
    path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(path)

    text = extract_text_from_file(path)
    skills = extract_skills(text)

    resumes_collection.insert_one({
        'email': current_user['email'],
        'filename': filename,
        'text': text,
        'skills': skills
    })

    return jsonify({'msg': 'Resume uploaded', 'skills': skills})

def normalize(skill):
    skill = str(skill).lower().strip()
    skill = skill.replace(".", "").replace("+", "p").replace(" ", "")

    mapping = {
        "ml": "machinelearning",
        "machinelearning": "machinelearning",
        "ai": "artificialintelligence",
        "artificialintelligence": "artificialintelligence",
        "nodejs": "nodejs",
        "mongodb": "mongodb",
        "cpp": "cpp",
        "js": "javascript",
        "javascript": "javascript"
    }

    return mapping.get(skill, skill)


# -------- MATCH --------
@app.route('/api/match', methods=['POST'])
@token_required
def match_job(current_user):
    data = request.json
    job_desc = data.get('job_description', '').lower()

    # -------- SIMPLE + SAFE JOB SKILLS --------
    job_skills_raw = job_desc.replace(",", " ").split()
    job_skills_norm = set([normalize(s) for s in job_skills_raw])

    all_resumes = list(resumes_collection.find())
    all_resumes.extend(json_resumes)

    results = []

    for res in all_resumes:
        resume_text = str(res.get('text', '')).lower()
        resume_skills = res.get('skills', [])

        if not isinstance(resume_skills, list):
            resume_skills = str(resume_skills).replace(",", " ").split()

        resume_skills_norm = set([normalize(s) for s in resume_skills])

        # -------- ORIGINAL LOGIC (SAFE) --------
        common = job_skills_norm & resume_skills_norm
        missing = list(job_skills_norm - resume_skills_norm)

        skill_score = len(common) / max(len(job_skills_norm), 1)

        # -------- AI SCORE --------
        try:
            ai_score = get_similarity_score(job_desc, resume_text)
        except:
            ai_score = 0

        # -------- FINAL SCORE --------
        if len(job_skills_norm) > 0 and len(common) == len(job_skills_norm):
            final_score = 1.0   # ✅ 100%
        else:
            final_score = (0.7 * skill_score) + (0.3 * ai_score)

        results.append({
            'filename': res.get('filename', 'unknown'),
            'skills': resume_skills,
            'matched_skills': list(common),
            'missing_skills': missing,
            'score': round(final_score, 3)
        })

    results.sort(key=lambda x: x['score'], reverse=True)

    return jsonify(results)


if __name__ == '__main__':
    os.makedirs('uploads', exist_ok=True)
    app.run(debug=True)

