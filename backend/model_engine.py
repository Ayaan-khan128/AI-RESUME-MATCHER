from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer, util

# -------- LOAD MODEL ONCE --------
try:
    model = SentenceTransformer('all-MiniLM-L6-v2')
    USE_BERT = True
    print("✅ BERT Model Loaded")
except Exception as e:
    print("❌ BERT failed, using TF-IDF only:", e)
    USE_BERT = False

# Reuse vectorizer (no re-fit params each call)
vectorizer = TfidfVectorizer(stop_words='english')

# -------- TF-IDF --------
def tfidf_similarity(text1, text2):
    if not text1.strip() or not text2.strip():
        return 0.0
    tfidf = vectorizer.fit_transform([text1, text2])
    score = cosine_similarity(tfidf[0:1], tfidf[1:2])[0][0]
    # already in [0,1]
    return float(score)

# -------- BERT --------
def bert_similarity(text1, text2):
    if not text1.strip() or not text2.strip():
        return 0.0
    emb1 = model.encode(text1, convert_to_tensor=True, normalize_embeddings=True)
    emb2 = model.encode(text2, convert_to_tensor=True, normalize_embeddings=True)
    score = util.cos_sim(emb1, emb2).item()  # [-1, 1]
    # normalize to [0,1] for stable mixing
    return float((score + 1) / 2)

# -------- FINAL SCORE --------
def get_similarity_score(job_desc, resume_text):
    try:
        job_desc = (job_desc or "").lower()
        resume_text = (resume_text or "").lower()

        tfidf_score = tfidf_similarity(job_desc, resume_text)

        if USE_BERT:
            bert_score = bert_similarity(job_desc, resume_text)
            final_score = (0.4 * tfidf_score) + (0.6 * bert_score)
        else:
            final_score = tfidf_score  # fallback

        return float(final_score)

    except Exception as e:
        print("Error:", e)
        return 0.0