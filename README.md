# Sentiment Analysis Web App 🚀

A production-ready Sentiment Analysis application that classifies text into **Positive**, **Neutral**, or **Negative** sentiments. This project started as an exploration of NLP techniques on Amazon reviews and evolved into a fully functional web application with a premium, responsive UI.

---

## 📖 What This Project Does

This project performs advanced sentiment analysis on user-provided text. 
1. **Model Comparison (Notebook)**: Initially, it compares traditional Bag-of-Words approaches (like NLTK's VADER) against state-of-the-art Transformer models (HuggingFace RoBERTa) on an Amazon Reviews dataset.
2. **Web Application**: It deploys the superior Transformer model (RoBERTa) via a high-performance **FastAPI** backend and serves a sleek, glassmorphism-styled web interface where users can test sentences in real-time.

---

## 🤔 Why This Project Exists

The main goals of this project are to:
- **Evaluate NLP Models**: Understand the limitations of rule-based sentiment analyzers (VADER) when dealing with sarcasm or complex sentence structures compared to context-aware deep learning models (RoBERTa).
- **Bridge the Gap Between ML and Production**: Taking a machine learning model out of a Jupyter Notebook and deploying it as a scalable REST API.
- **Build a Complete Product**: Showcasing how to build an end-to-end Machine Learning portfolio project, complete with a visually appealing and user-friendly frontend.

---

## 🛠️ Technology Stack

### Machine Learning & Data Science
- **Python**: Core programming language.
- **HuggingFace Transformers**: Used to load the `cardiffnlp/twitter-roberta-base-sentiment` model.
- **NLTK (VADER)**: Used in the notebook for baseline sentiment scoring.
- **Pandas, Matplotlib, Seaborn**: Used for Data Analysis and Exploratory Data Analysis (EDA) on the Amazon Reviews dataset.

### Backend Development
- **FastAPI**: A modern, fast web framework used to serve the machine learning model and build the API endpoints.
- **Uvicorn**: ASGI web server implementation for FastAPI.
- **Jinja2**: Templating engine to serve the HTML frontend directly from the FastAPI backend.

### Frontend Development
- **HTML5 & Vanilla CSS**: Used to create a premium dark-mode UI with frosted glass (glassmorphism) effects.
- **Vanilla JavaScript**: Handles asynchronous API calls (Fetch API), form validation, and dynamic CSS animations (progress bars, loading states).

---

## 🚀 How to Run the Project Locally

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/SentimentAnalysis.git
cd SentimentAnalysis
```

### 2. Install Dependencies
Make sure you have a virtual environment activated, then run:
```bash
pip install -r requirements.txt
```

### 3. Download the Pre-trained Model
The RoBERTa model is quite large, so it is not included in the repository. Run the setup script to download and save it locally:
```bash
python save_model.py
```
*(This will create a `roberta_model/` directory in your project folder.)*

### 4. Start the FastAPI Server
```bash
uvicorn main:app --reload
```

### 5. Open the Web App
Visit **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser to interact with the UI!

You can also visit **[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)** to test the API directly using FastAPI's built-in Swagger documentation.

---

## ✨ Features

- **Real-time Inference**: Get sentiment scores in milliseconds.
- **Dominant Sentiment Detection**: Automatically highlights the most confident sentiment (😊 Positive, 😐 Neutral, 😞 Negative).
- **Confidence Breakdown**: Animated progress bars showing the exact percentage score for each category.
- **Premium UI**: Dark mode, interactive elements, animated loading states, and API health indicators.
"# Sentiment-Analysis" 
