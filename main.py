import io
import os
import numpy as np
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.preprocessing import image
from PIL import Image, ImageOps

app = FastAPI(title="PlantCare AI - Disease Detection API")

# Enable CORS for external frontends or local file origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
WEIGHTS_PATH = os.path.join(BASE_DIR, "plant_weights.weights.h5")

# Re-create the MobileNetV2 architecture and load trained weights
# (weights=None when plant_weights.weights.h5 is present avoids an unnecessary ImageNet download;
# load_weights overwrites all layers with the exact trained weights)
base_model = MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights=None if os.path.exists(WEIGHTS_PATH) else "imagenet",
)
model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dropout(0.3),
    layers.Dense(38, activation='softmax')
])

if os.path.exists(WEIGHTS_PATH):
    model.load_weights(WEIGHTS_PATH)
    # Warm up TF graph so the first /predict request doesn't hit client timeouts
    model.predict(np.zeros((1, 224, 224, 3), dtype=np.float32), verbose=0)
    print("Model weights loaded and warmed up successfully.")
else:
    print(f"Warning: {WEIGHTS_PATH} not found.")

CLASS_NAMES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew', 'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot', 'Corn_(maize)___Common_rust_', 
    'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy', 'Grape___Black_rot', 
    'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 'Grape___healthy', 
    'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot', 'Peach___healthy', 
    'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy', 'Potato___Early_blight', 
    'Potato___Late_blight', 'Potato___healthy', 'Raspberry___healthy', 'Soybean___healthy', 
    'Squash___Powdery_mildew', 'Strawberry___Leaf_scorch', 'Strawberry___healthy', 
    'Tomato___Bacterial_spot', 'Tomato___Early_blight', 'Tomato___Late_blight', 
    'Tomato___Leaf_Mold', 'Tomato___Septoria_leaf_spot', 'Tomato___Spider_mites Two-spotted_spider_mite', 
    'Tomato___Target_Spot', 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus', 
    'Tomato___healthy'
]

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model": "MobileNetV2",
        "classes_count": len(CLASS_NAMES),
        "weights_loaded": os.path.exists(WEIGHTS_PATH)
    }

@app.get("/api/classes")
def get_classes():
    return {"classes": CLASS_NAMES}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        pil_img = ImageOps.exif_transpose(Image.open(io.BytesIO(image_bytes))).convert("RGB")
        pil_img = pil_img.resize((224, 224), Image.BILINEAR)
        
        img_array = image.img_to_array(pil_img, dtype=np.float32)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = tf.keras.applications.mobilenet_v2.preprocess_input(img_array)
        
        predictions = model.predict(img_array)
        probabilities = predictions[0]
        predicted_index = int(np.argmax(probabilities))
        confidence = float(probabilities[predicted_index])
        
        # Calculate top 5 predictions for richer diagnosis analysis
        top_indices = np.argsort(probabilities)[::-1][:5]
        top_predictions = [
            {
                "class": CLASS_NAMES[int(i)],
                "confidence": round(float(probabilities[int(i)]) * 100, 2)
            }
            for i in top_indices
        ]
        
        return {
            "class": CLASS_NAMES[predicted_index],
            "confidence": round(confidence * 100, 2),
            "top_predictions": top_predictions
        }
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

# Mount static files and serve index.html
js_dir = os.path.join(BASE_DIR, "js")
css_dir = os.path.join(BASE_DIR, "css")
index_file = os.path.join(BASE_DIR, "index.html")

if os.path.exists(js_dir):
    app.mount("/js", StaticFiles(directory=js_dir), name="js")
if os.path.exists(css_dir):
    app.mount("/css", StaticFiles(directory=css_dir), name="css")

@app.get("/")
def serve_ui():
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"message": "Plant Disease Detection API is running!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
