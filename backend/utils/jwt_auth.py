from flask import request, jsonify
import jwt, os
from functools import wraps
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY")

client = MongoClient(os.getenv("MONGO_URI"))
db = client['ai_resume_matcher']
users = db['users']

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            token = request.headers['Authorization'].split(" ")[1]
        if not token:
            return jsonify({'msg': 'Token missing'}), 401
        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
            current_user = users.find_one({'email': data['email']})
        except:
            return jsonify({'msg': 'Invalid token'}), 401
        return f(current_user, *args, **kwargs)
    return decorated
