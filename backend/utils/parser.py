import pdfminer.high_level
import docx2txt
import json, re, os

def extract_text_from_file(filepath):
    if filepath.endswith(".pdf"):
        return pdfminer.high_level.extract_text(filepath)
    elif filepath.endswith(".docx"):
        return docx2txt.process(filepath)
    return ""

def extract_skills(text):
    with open(os.path.join(os.path.dirname(__file__), 'skills.json')) as f:
        skill_list = json.load(f)
    found = []
    lower_text = text.lower()
    for skill in skill_list:
        if re.search(r'\b' + re.escape(skill.lower()) + r'\b', lower_text):
            found.append(skill)
    return list(set(found))
