# Clueso.io Clone

A comprehensive clone of [Clueso.io](https://www.clueso.io/) - an AI-powered product video creation platform. This project recreates the core functionality of screen recording, AI-powered script generation, voice synthesis, and step-by-step documentation generation.

## 🎯 Features

### Core Features Implemented:
- **🎬 Screen Recording**: Chrome extension captures screen, audio, and DOM events
- **🤖 AI Script Generation**: Gemini AI processes raw narration into polished scripts
- **🗣️ Voice Synthesis**: ElevenLabs generates professional AI voiceovers
- **📝 Step-by-Step Instructions**: Automatic extraction of user actions from DOM events
- **📊 Dashboard**: Modern dashboard with recordings list and quick actions
- **🔐 Authentication**: Login/signup flows with session management

## 🏗️ Architecture

The system consists of 4 main components:

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│ Chrome Extension │────▶│  Node.js Server  │────▶│  Python FastAPI  │
│   (Recording)    │     │    (Port 3001)   │     │   (Port 8000)    │
└──────────────────┘     └──────────────────┘     └──────────────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │  Next.js Frontend│
                         │    (Port 3000)   │
                         └──────────────────┘
```

### Component Details:
- **Chrome Extension**: Captures screen video, microphone audio, and DOM events
- **Node.js Server**: Handles recording uploads, Deepgram transcription, Socket.IO for real-time updates
- **Python FastAPI**: AI processing with Gemini for scripts and ElevenLabs for voice synthesis
- **Next.js Frontend**: Modern dashboard UI with video player, instructions panel, and recordings management

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ 
- Python 3.10+
- Chrome browser (for extension)

### 1. Clone the Repository
```bash
cd c:\Users\imkas\Desktop\Clueso
```

### 2. Start the Frontend (Next.js)
```bash
cd Clueso_Frontend_layer-main
npm install
npm run dev
# Running on http://localhost:3000
```

### 3. Start the Node.js Backend
```bash
cd Clueso_Node_layer-main
npm install
npm run dev
# Running on http://localhost:3001
```

### 4. Start the Python AI Backend
```bash
cd ProductAI-main
pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
# Running on http://localhost:8000
```

### 5. Load the Chrome Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select `Clueso_extension-main/public` directory
5. The Clueso Recorder extension should appear

## ⚙️ Configuration

### API Keys (Optional - for full AI functionality)
Create `.env` files from the provided examples:

**Node.js Server** (`Clueso_Node_layer-main/.env`):
```env
PORT=3001
DEEPGRAM_API_KEY=your_key_here
PYTHON_SERVER_URL=http://localhost:8000
```

**Python Backend** (`ProductAI-main/.env`):
```env
GEMINI_API_KEY=your_key_here
ELEVENLABS_API_KEY=your_key_here
```

## 📁 Project Structure

```
Clueso/
├── Clueso_Frontend_layer-main/  # Next.js frontend
│   ├── app/
│   │   ├── page.tsx             # Landing page
│   │   ├── auth/                # Login/signup pages
│   │   ├── dashboard/           # Dashboard pages
│   │   └── recording/           # Recording viewer
│   ├── components/              # React components
│   └── hooks/                   # Custom hooks
│
├── Clueso_Node_layer-main/      # Node.js backend
│   ├── src/
│   │   ├── controllers/         # API controllers
│   │   ├── services/            # Business logic
│   │   ├── routes/              # API routes
│   │   └── config/              # Configuration
│   └── recordings/              # Stored recordings
│
├── ProductAI-main/              # Python AI backend
│   ├── app/
│   │   ├── main.py              # FastAPI app
│   │   └── services/            # AI services
│   └── requirements.txt
│
└── Clueso_extension-main/       # Chrome extension
    ├── public/
    │   ├── manifest.json        # Extension manifest
    │   ├── background.js        # Service worker
    │   └── content-script.js    # DOM event capture
    └── src/                     # Extension UI
```

## 🎮 Usage

1. **Landing Page**: Visit `http://localhost:3000` to see the landing page
2. **Authentication**: Sign up or login at `/auth/login` or `/auth/signup`
3. **Dashboard**: Access the dashboard at `/dashboard`
4. **Recording**: Use the Chrome extension to start a new recording
5. **View Recording**: After recording, view the result in the dashboard

## 🛠️ Development

### Frontend Development
```bash
cd Clueso_Frontend_layer-main
npm run dev
```

### Backend Development
```bash
cd Clueso_Node_layer-main
npm run dev
```

### Python Development
```bash
cd ProductAI-main
python -m uvicorn app.main:app --reload
```

## 📝 API Endpoints

### Node.js Server (Port 3001)
- `POST /api/v1/recording/process-recording` - Upload recording
- `GET /recordings/:filename` - Get recording file
- Socket.IO events: `register`, `video`, `audio`, `instructions`

### Python Server (Port 8000)
- `POST /audio-full-process` - Full AI processing pipeline
- `POST /process-recording` - Process DOM events

## 🤝 Contributing

This is a technical assignment/demo project. Feel free to fork and extend!

## 📄 License

ISC License

---

Built as a Clueso.io clone for technical demonstration purposes.
