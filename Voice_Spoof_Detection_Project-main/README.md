# S.A.V.E. — Speech Authenticity Verification Engine

S.A.V.E. is a full-stack voice spoofing detection application that uses AI to verify whether an audio sample is genuine or synthetically generated. It combines a Node.js/Express frontend with a Python/Flask ML backend powered by Facebook's Wav2Vec2 model.

---

## Features

- **Voice Spoofing Detection** — Upload audio files and receive a real/spoof prediction with confidence score
- **Threat Level Assessment** — HIGH/LOW threat classification with detailed breakdown (replay attack, voice synthesis, conversion checks)
- **User Authentication** — Secure signup/login with bcrypt password hashing and session management
- **Audio File Properties** — Displays analysis time, audio duration, SNR, and sample rate
- **Responsive UI** — Clean, modern dashboard built with HTML/CSS/JS

---

## Project Structure

```
voice-spoof-final/
├── server.js           # Express server — auth routes (signup, login, logout, session)
├── database.js         # SQLite database setup and connection
├── users.db            # SQLite database file
├── app.py              # Flask API server — /predict endpoint for ML inference
├── inference.py        # Standalone inference script for testing
├── load_model.py       # Model loading utility
├── train.py            # Fine-tuning script using HuggingFace Trainer
├── requirements.txt    # Python dependencies
├── package.json        # Node.js dependencies
├── public/
│   ├── index.html      # Landing page
│   ├── login.html      # Login page
│   ├── signup.html     # Signup page
│   ├── dashboard.html  # Main analysis dashboard
│   ├── script.js       # Frontend JavaScript logic
│   └── style.css       # Stylesheet
└── README.md
```

> **Note:** Place all HTML, CSS, and JS files in a `public/` folder so Express can serve them as static files.

---

## Prerequisites

- **Node.js** v16+
- **Python** 3.8+
- **pip** and **npm**

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/voice-spoof-final.git
cd voice-spoof-final
```

### 2. Install Node.js dependencies

```bash
npm install
```

### 3. Install Python dependencies

```bash
pip install -r requirements.txt
```

---

## Running the Application

You need to run both servers simultaneously.

### Start the Node.js server (frontend + auth)

```bash
npm start
# Server runs at http://localhost:3000
```

### Start the Flask server (ML inference)

```bash
python app.py
# Server runs at http://localhost:5000
```

Open your browser and navigate to `http://localhost:3000`.

---

## API Endpoints

### Node.js (Port 3000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/signup` | Register a new user |
| POST | `/api/login` | Authenticate a user |
| GET | `/api/session` | Check current session status |
| POST | `/api/logout` | End the user session |

### Flask (Port 5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/predict` | Analyze an audio file for spoofing |

**`/predict` usage:**
```bash
curl -X POST http://localhost:5000/predict \
  -F "file=@path/to/audio.wav"
```

**Response:**
```json
{ "predicted_label": "real" }
```
or
```json
{ "predicted_label": "spoof" }
```

---

## Model

The application uses **[facebook/wav2vec2-base](https://huggingface.co/facebook/wav2vec2-base)** from HuggingFace, fine-tuned for binary sequence classification (real vs. spoof). Audio is automatically resampled to 16kHz before inference.

### Fine-tuning (Optional)

To train the model on your own dataset, edit `train.py` to point to your data and labels, then run:

```bash
python train.py
```

The fine-tuned model will be saved to `./fine_tuned_wav2vec`. Update `app.py` to load from this path instead of the base model.

---

## Configuration

| Setting | Location | Default | Notes |
|---------|----------|---------|-------|
| Session secret | `server.js` | `'a-very-strong-secret-key...'` | **Change in production** |
| HTTPS cookie | `server.js` | `false` | Set `secure: true` when using HTTPS |
| Node.js port | `server.js` | `3000` | |
| Flask port | `app.py` | `5000` | |

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, JavaScript |
| Auth Backend | Node.js, Express, express-session, bcrypt |
| Database | SQLite3 |
| ML Backend | Python, Flask, PyTorch, torchaudio |
| ML Model | HuggingFace Transformers (Wav2Vec2) |

---

## License

ISC