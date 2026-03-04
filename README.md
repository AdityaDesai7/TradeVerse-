<p align="center">
  <h1 align="center">TradeVerse</h1>
  <p align="center"><strong>AI-Powered Social Trading Platform</strong></p>
  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Project Structure</a>
  </p>
</p>

---

## Overview

**TradeVerse** is a modern, AI-powered social trading platform that combines real-time trading capabilities with social features and intelligent strategy building. Built with a sleek, glassmorphism-inspired dark UI, it delivers a premium trading experience.

---

## Features

- **📊 Command Center Dashboard** — Real-time portfolio stats, interactive charts, and quick actions at a glance.
- **🧠 AI Strategy Builder** — Chatbot-powered strategy creation with a three-panel layout for building, testing, and deploying trading strategies.
- **⚡ Trade Execution Arena** — Live trade execution with signal tracking and position management.
- **🏆 Arena of Legends** — Social leaderboard and strategy-sharing feed to learn from top traders.
- **👤 Trader Profile** — Personal performance analytics, achievement tracking, and trading identity.
- **🔑 Admin Intelligence Command** — Admin-only analytics dashboard with AI-driven insights.

---

## Tech Stack

| Layer        | Technology                  |
|--------------|-----------------------------|
| **Backend**  | Python · Flask              |
| **Frontend** | HTML5 · CSS3 · JavaScript   |
| **Templating** | Jinja2                   |
| **Icons**    | Lucide Icons (SVG)          |
| **Styling**  | Custom CSS (Glassmorphism, Dark Theme, Micro-animations) |

---

## Getting Started

### Prerequisites

- Python 3.10+
- pip

### Installation

```bash
# Clone the repository
git clone https://github.com/AdityaDesai7/TradeVerse-.git
cd TradeVerse-

# Create a virtual environment
python -m venv venv
source venv/bin/activate        # macOS / Linux
venv\Scripts\activate           # Windows

# Install dependencies
pip install -r requirements.txt

# Run the app
python app.py
```

Then open **http://localhost:5000** in your browser. 🚀

---

## Project Structure

```
TradeVerse/
├── app.py                  # Flask application server & routes
├── requirements.txt        # Python dependencies
├── static/
│   ├── css/
│   │   ├── styles.css      # Core design system & layout
│   │   └── polish.css      # Animations & micro-interactions
│   └── js/
│       ├── main.js         # Core app logic & navigation
│       ├── components.js   # Reusable UI components
│       ├── dashboard.js    # Dashboard charts & widgets
│       ├── strategy-builder.js  # AI strategy builder logic
│       ├── mockData.js     # Demo data for development
│       └── polish.js       # UI polish & animations
└── templates/
    ├── base.html           # Base layout template
    ├── dashboard.html      # Command Center page
    ├── strategy-builder.html  # AI Strategy Builder page
    ├── trade.html          # Trade Execution page
    ├── wizards.html        # Social Leaderboard page
    ├── profile.html        # Trader Profile page
    └── admin.html          # Admin Dashboard page
```

---

## API Endpoints

| Method | Route              | Description           |
|--------|--------------------|-----------------------|
| GET    | `/`                | Dashboard             |
| GET    | `/strategy-builder`| AI Strategy Builder   |
| GET    | `/trade`           | Trade Execution       |
| GET    | `/wizards`         | Social Leaderboard    |
| GET    | `/profile`         | Trader Profile        |
| GET    | `/admin`           | Admin Dashboard       |
| GET    | `/api/health`      | Health check endpoint |

---

## License

This project is proprietary. All rights reserved.

---

<p align="center">
  Built with ❤️ by <strong>Aditya Desai</strong>
</p>
