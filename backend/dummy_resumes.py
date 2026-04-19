from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import os
import random

os.makedirs("uploads", exist_ok=True)

skills_pool = [
    "Python", "Java", "React", "Node.js",
    "MongoDB", "AWS", "Docker", "Flask"
]

for i in range(1, 101):
    filename = f"resume_{i}.pdf"
    path = os.path.join("uploads", filename)

    c = canvas.Canvas(path, pagesize=letter)
    
    text = c.beginText(40, 750)

    skills = random.sample(skills_pool, 4)

    content = [
        f"Candidate Name: Candidate {i}",
        "Education: B.Tech CSE",
        f"Experience: {random.choice(['Fresher', '1 year', '2 years'])}",
        "",
        "Skills:",
        ", ".join(skills),
        "",
        "This is a generated resume."
    ]

    for line in content:
        text.textLine(line)

    c.drawText(text)
    c.save()

print("✅ 100 REAL PDF resumes created")