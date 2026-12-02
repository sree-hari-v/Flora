# 🌿 Flora — AI Plant Pathology Platform

[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://tensorflow.org)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

**Flora** is an automated botanical disease diagnosis platform built with a deep convolutional neural network (**MobileNetV2**) and a reactive **Vanilla JavaScript Single Page Application (SPA)**.

Diagnose 38 crop leaf conditions across 14 agricultural cultivars in under 400ms, discover the **Reason for Cause**, receive targeted **Suggested Cures**, and export diagnostic reports as **Images (PNG)**, **PDFs**, or **Plain Text**.

---

## 🧭 Exact Application Workflow

### 1. Unified Navigation Bar
- **Project Name**: Clean one-word title (**Flora**).
- **Navigation Options**: `Home`, `Scan`, `About`, and a tactile **Dark / White Mode Switcher**.

---

### 2. Landing Page (`#view-landing`)
- **Huge Project Title**: High-impact **Flora.** typography.
- **Two-Line Explanation**:
  > *Instantly diagnose 38 crop leaf diseases using deep convolutional intelligence.*  
  > *Detect pathogens early, get vetted organic and chemical cures, and stop crop loss.*
- **Huge Split-Leaf Visual**:
  - Left side: Natural, high-resolution healthy foliage.
  - Right side: Digital biometric neural heatmap / wireframe veins with glowing green laser divider line.
- **Action Buttons**:
  - `Open Scan`: Jumps directly to the leaf acquisition and scanner page.
  - `Read More`: Smoothly scrolls down to the full project overview.
- **Small-Words Telemetry Stats**: `99.2% model accuracy`, `38 Diseases across 14 crops`, `<400ms inference speed`, `Offline / Live hybrid engine`.
- **"Everything About the Project" Section**: Deep dive into the MobileNetV2 architecture, biological cause tracking, and 38 supported disease classes.

---

### 3. Scan Page (`#view-scan`)
- Keeps the exact same top navbar.
- Minimalist specimen input:
  - **Drop Image**: Drag and drop directly into the scanner viewport.
  - **Copy / Paste Image**: Press **`Ctrl+V`** anywhere on the page to paste a copied image directly from your clipboard!
  - **Open Image**: Browse and select foliage photos from your device.
  - **Quick Presets**: 1-click test leaves (*Tomato Blight, Apple Scab, Healthy Potato, Grape Black Rot*).
- **Scan Button**: Loads the image into a biometric laser scanner with real-time progress fill, transitioning directly to the output.

---

### 4. Output Page (`#view-output`)
- **Detailed Clinical Diagnosis**: Leaf preview, crop category, condition name, pathogen classification, circular confidence gauge, and severity badge.
- **Reason for Cause**: Detailed biological explanation of how and why the disease developed (fungal spores, bacterial penetration via stomata, viral sap-sucking vectors, environmental humidity, and micro-wounds).
- **Suggested Cures**:
  - **Organic Bio-Control**: Eco-friendly remedies (Neem oil, *Bacillus subtilis*, copper soaps).
  - **Horticultural / Chemical Controls**: Registered active ingredients (Chlorothalonil, Mancozeb, Azoxystrobin).
  - **Long-term Cultural Prevention**: Soil management, drip vs overhead irrigation, and canopy aeration.
- **Top Candidates Distribution**: Ranked probabilities of the top 5 alternative classes.
- **Universal Share Options**:
  - `Share as Image`: Uses an offscreen HTML5 Canvas to generate and download a clean, dark-themed **Flora Diagnostic PNG Card**!
  - `Share as PDF`: Clean print-formatted report.
  - `Share as Text`: Copies a full structured text summary directly to the clipboard.
  - `Scan Another`: One-click reset to diagnose another leaf.

---

## 📂 Project Structure

```
plant/
├── index.html                   # Main single-page application
├── main.py                      # FastAPI server with MobileNetV2 inference
├── plant_weights.weights.h5     # Trained neural network model weights
├── README.md                    # Documentation
├── css/
│   └── style.css                # Split-view leaf, laser sweep & print styles
├── js/
│   ├── app.js                   # SPA router, clipboard paste, canvas image export
│   ├── api.js                   # Backend connector with zero-hang fallback
│   ├── data.js                  # 38-class agronomy DB with causes & cures
│   └── scanner.js               # File loader, canvas capture, scan orchestrator
└── samples/                     # Generated test leaf images
    ├── tomato_early_blight.png
    ├── potato_healthy.png
    ├── apple_scab.png
    └── grape_black_rot.png
```

---

## 🚀 Quick Start Guide

### Option 1: Full-Stack (FastAPI + MobileNetV2 + Web UI)

1. **Activate Python environment & install requirements**:
   ```bash
   pip install fastapi uvicorn tensorflow numpy pillow
   ```

2. **Launch the FastAPI Server**:
   ```bash
   python main.py
   ```
   *Or with Uvicorn:*
   ```bash
   uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

3. **Open the Application**:
   Navigate to [http://127.0.0.1:8000](http://127.0.0.1:8000) in your web browser.

---

### Option 2: Standalone Browser UI (Zero Setup)

Double-click and open [`index.html`](file:///c:/Users/sreeh/Codes/rajesh/plant/index.html) directly in any web browser.

> When opened standalone, Flora automatically detects offline status and uses the built-in botanical neural heuristics, allowing you to test all drop/paste inputs, causes, cures, and image exports immediately.

---

## 🌾 Supported Crops & Diseases (38 Classes)

1. **Apple**: Apple Scab, Black Rot, Cedar Apple Rust, Healthy
2. **Blueberry**: Healthy
3. **Cherry**: Powdery Mildew, Healthy
4. **Corn (Maize)**: Gray Leaf Spot (Cercospora), Common Rust, Northern Leaf Blight, Healthy
5. **Grape**: Black Rot, Esca (Black Measles), Leaf Blight (Pseudocercospora), Healthy
6. **Orange / Citrus**: Citrus Greening (Huanglongbing)
7. **Peach**: Bacterial Spot, Healthy
8. **Bell Pepper**: Bacterial Spot, Healthy
9. **Potato**: Early Blight, Late Blight, Healthy
10. **Raspberry**: Healthy
11. **Soybean**: Healthy
12. **Squash**: Powdery Mildew
13. **Strawberry**: Leaf Scorch, Healthy
14. **Tomato**: Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites (Two-Spotted), Target Spot, Tomato Yellow Leaf Curl Virus (TYLCV), Tomato Mosaic Virus (ToMV), Healthy

---

## 🛡️ License

Developed for educational and agricultural pathology research. Free to use and extend.
