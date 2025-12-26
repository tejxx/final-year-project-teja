import nltk
from nltk.stem.lancaster import LancasterStemmer
stemmer = LancasterStemmer()

nltk.download('punkt')
nltk.download('wordnet')
nltk.download('omw-1.4')

import numpy as np
import tensorflow as tf
import random
import json
import re
import asyncio
import websockets
import os

from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras import backend as K

from Handlers.Handler import Handler

# -------------------- FLASK (for CORS safety) --------------------
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# -------------------- HELPER FUNCTIONS --------------------

def clean_place(text):
    """Remove symbols and normalize place names"""
    if text is None:
        return None
    return re.sub(r'[^A-Za-z ]', '', text).strip().upper()

def extract_source_dest(query):
    pattern = r"from (.*?) to (.*?)$|between (.*?) and (.*?)$"
    match = re.search(pattern, query, re.IGNORECASE)

    if match:
        source = match.group(1) or match.group(3)
        destination = match.group(2) or match.group(4)
        return clean_place(source), clean_place(destination)

    return None, None

def bag_of_words(sentence, words):
    bag = np.zeros(len(words))
    sentence_words = nltk.word_tokenize(sentence)
    sentence_words = [stemmer.stem(word.lower()) for word in sentence_words]

    for sw in sentence_words:
        for i, word in enumerate(words):
            if word == sw:
                bag[i] = 1

    return np.array(bag)

# -------------------- LOAD DATA --------------------

with open('./Data/data.json', 'r') as f:
    data = json.load(f)

words = []
docs_questions = []
docs_intents = []
labels = []

for intent in data["intents"]:
    for question in intent["questions"]:
        tokens = nltk.word_tokenize(question)
        words.extend(tokens)
        docs_questions.append(tokens)
        docs_intents.append(intent['tag'])

        if intent['tag'] not in labels:
            labels.append(intent['tag'])

words = [stemmer.stem(w.lower()) for w in words if w.isalnum()]
words = sorted(list(set(words)))
labels = sorted(labels)

# -------------------- TRAIN MODEL --------------------

training_data = []
output_empty = [0] * len(labels)

for i, tokens in enumerate(docs_questions):
    stemmed = [stemmer.stem(w.lower()) for w in tokens if w.isalnum()]
    bag = [1 if w in stemmed else 0 for w in words]

    output_row = output_empty[:]
    output_row[labels.index(docs_intents[i])] = 1

    training_data.append([bag, output_row])

random.shuffle(training_data)

X_train = np.array([x[0] for x in training_data])
y_train = np.array([x[1] for x in training_data])

model = Sequential([
    Dense(128, input_shape=(len(X_train[0]),), activation="relu"),
    Dropout(0.5),
    Dense(64, activation="relu"),
    Dropout(0.5),
    Dense(len(y_train[0]), activation="softmax")
])

model.compile(loss="categorical_crossentropy", optimizer="adam", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=200, batch_size=8, verbose=1)

model.save("chatbot_model.h5")
print("Model trained and saved!")

# -------------------- LOAD MODEL ONCE --------------------

model = load_model("chatbot_model.h5")
handler = Handler()

# -------------------- PREDICTION --------------------

def predict_intent(text):
    source, destination = extract_source_dest(text)

    safe_text = text
    if source:
        safe_text = safe_text.replace(source, "{source}")
    if destination:
        safe_text = safe_text.replace(destination, "{destination}")

    bow = bag_of_words(safe_text, words)
    res = model.predict(np.array([bow]))[0]
    idx = np.argmax(res)

    return labels[idx] if res[idx] > 0.7 else "unknown"

# -------------------- CHATBOT LOGIC --------------------

async def chatbot_response(text):
    intent = predict_intent(text)
    source, destination = extract_source_dest(text)

    if intent == "bus_route_planning":
        return handler.getBuses(source, destination, random.choice(data['intents'][0]["responses"]))

    if intent == "metro_train_fare":
        return handler.getMetroFare(source, destination, random.choice(data['intents'][7]["responses"]))

    if intent == "metro_train_route_planning":
        return handler.getMetroRoutePlanning(source, destination, data['intents'][5]["responses"])

    if intent == "bus_fare":
        return handler.getBusFare(source, destination, data['intents'][3]["responses"])

    if intent == "suburban_train_route_planning":
        return await handler.getLocalTrainBetweenStations(
            source, destination, data['intents'][9]["responses"][0]
        )

    return "Sorry, I couldn't understand. Please ask again clearly."

# -------------------- WEBSOCKET SERVER --------------------

async def echo(websocket):
    print("WebSocket connected")
    async for message in websocket:
        response = await chatbot_response(message)
        await websocket.send(str(response))

async def main():
    async with websockets.serve(echo, "localhost", 8090):
        await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())


