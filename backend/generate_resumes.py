import random
import json

skills_pool = [
    "Python", "Java", "C++", "React", "Node.js",
    "MongoDB", "MySQL", "AWS", "Docker", "Kubernetes",
    "HTML", "CSS", "JavaScript", "Flask", "Django",
    "TensorFlow", "Machine Learning", "Data Analysis"
]

education_levels = ["B.Tech CSE", "BCA", "MCA", "B.Sc IT"]
experience_levels = ["Fresher", "1 year", "2 years", "3 years", "5 years"]

resumes = []

for i in range(1, 101):
    num_skills = random.randint(4, 8)
    skills = random.sample(skills_pool, num_skills)

    resume = {
        "id": i,
        "filename": f"resume_{i}.pdf",
        "skills": skills,
        "experience": random.choice(experience_levels),
        "education": random.choice(education_levels)
    }

    resumes.append(resume)

# Save file
with open("resumes.json", "w") as f:
    json.dump(resumes, f, indent=4)

print("✅ 100 synthetic resumes generated successfully!")