from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from scipy.special import softmax
import torch
import os
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from fastapi import Request

app = FastAPI(title="RoBERTa Sentiment Analysis API")

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Define the local path where the model was saved
MODEL_PATH = "./roberta_model"

# Global variables for model and tokenizer
tokenizer = None
model = None

# Input schema
class SentimentRequest(BaseModel):
    text: str

# Output schemas
class SentimentScores(BaseModel):
    negative: float
    neutral: float
    positive: float

class SentimentResponse(BaseModel):
    sentiment: str
    confidence: float
    scores: SentimentScores

@app.on_event("startup")
def load_model():
    global tokenizer, model
    if not os.path.exists(MODEL_PATH):
        raise RuntimeError(f"Model directory '{MODEL_PATH}' not found. Please run save_model.py first.")
    
    print("Loading model from local directory...")
    tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
    model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)
    print("Model loaded successfully!")

@app.post("/predict", response_model=SentimentResponse)
def predict_sentiment(request: SentimentRequest):
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")
    
    try:
        # Tokenize input
        encoded_text = tokenizer(request.text, return_tensors='pt')
        
        # Get predictions
        with torch.no_grad():
            output = model(**encoded_text)
        
        # Apply softmax to get probabilities
        scores = output[0][0].detach().numpy()
        scores = softmax(scores)
        
        # Determine dominant sentiment and confidence
        score_dict = {
            "Negative": float(scores[0]),
            "Neutral": float(scores[1]),
            "Positive": float(scores[2])
        }
        dominant_sentiment = max(score_dict, key=score_dict.get)
        confidence = round(score_dict[dominant_sentiment] * 100, 1)
        
        return SentimentResponse(
            sentiment=dominant_sentiment,
            confidence=confidence,
            scores=SentimentScores(
                negative=round(float(scores[0]) * 100, 1),
                neutral=round(float(scores[1]) * 100, 1),
                positive=round(float(scores[2]) * 100, 1)
            )
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/", response_class=HTMLResponse)
def root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})
