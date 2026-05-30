from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_NAME = "cardiffnlp/twitter-roberta-base-sentiment"
SAVE_PATH = "./roberta_model"

print(f"Downloading and saving model '{MODEL_NAME}' to '{SAVE_PATH}'...")

# Download and save tokenizer
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
tokenizer.save_pretrained(SAVE_PATH)

# Download and save model
model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)
model.save_pretrained(SAVE_PATH)

print("Model saved successfully!")
