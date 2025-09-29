from flask import Flask, render_template, request
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os

app = Flask(__name__)

# Load trained model
model = load_model("bodyshape_model3.h5")

# Define class labels (adjust these to match your training classes!)
class_labels = ["Hourglass", "Inverted Triangle", "Pear", "Rectangle", "Triangle"]

@app.route("/")
def home():
    return render_template("login.html")

@app.route("/signup")
def signup():
    return render_template("signup.html")

@app.route("/index")
def login():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return render_template("index.html", result="No file uploaded")

    file = request.files["file"]
    if file.filename == "":
        return render_template("index.html", result="No file uploaded")

    # Save file temporarily
    filepath = os.path.join("static", file.filename)
    file.save(filepath)

    # Preprocess image for model
    img = image.load_img(filepath, target_size=(128, 128))  # 👈 change size to match your model input
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) / 255.0   # normalize like during training

    # Predict
    predictions = model.predict(img_array)
    predicted_class = class_labels[np.argmax(predictions)]

    return render_template("index.html", result=predicted_class, uploaded_image=filepath)
    

if __name__ == "__main__":
    app.run(debug=True)
