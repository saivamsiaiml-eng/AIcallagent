# AI Call Agent

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-000000?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Twilio](https://img.shields.io/badge/Twilio-Voice-F22F46?logo=twilio&logoColor=white)](https://www.twilio.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An AI-powered outbound voice agent for course counseling, prospect qualification, demo scheduling, and booking capture. The app combines Flask, Twilio Programmable Voice, speech gathering, a structured course knowledge base, and a browser dashboard.

## Features

- Natural voice call flows for course counseling
- Course, fee, placement, project, internship, and schedule answers
- Guided demo date and time selection
- Student details and booking confirmation
- Twilio voice webhook integration
- Safe simulation mode for local webhook testing
- Responsive call-control dashboard
- JSON health endpoint for deployment monitoring

## Architecture

```text
Browser Dashboard
       |
       v
Flask API + Dashboard
       |
       +--> Twilio REST API (start outbound calls)
       |
       +--> Twilio Voice Webhooks
                   |
                   v
          AI conversation state
          Knowledge base + booking system
```

## Quick Start

**Requirements**

- Python 3.11+
- A Twilio account and verified phone number
- A publicly reachable HTTPS URL (ngrok or a cloud deployment)

**1. Clone and enter the project**

```bash
git clone https://github.com/saivamsiaiml-eng/AIcallagent.git
cd AIcallagent/AI_Call/AI_CALL (3)/AI_CALL
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

**2. Configure environment**

Copy `.env.example` to `.env`, then add your Twilio credentials and public webhook URL.

```dotenv
BASE_URL=https://your-public-domain.example
VOICE_WEBHOOK_URL=https://your-public-domain.example/voice
TWILIO_ACCOUNT_SID=ACxxxxxxxx
TWILIO_AUTH_TOKEN=your_token
TWILIO_FROM_NUMBER=+15551234567
STUDENT_PHONE_NUMBER=+15557654321
SIMULATE_MODE=true
```

Never commit `.env` or real credentials.

**3. Run locally**

```bash
python app.py
```

Open `http://localhost:5000/` for the dashboard and `http://localhost:5000/health` for health status.

For a public Twilio callback, expose local port 5000 with a tunnel:

```bash
ngrok http 5000
```

Set `BASE_URL` and `VOICE_WEBHOOK_URL` to the generated HTTPS URL, ending the webhook URL with `/voice`.

## Usage

Start a call from the dashboard or the command line:

```bash
python call.py --simulate +15557654321
python call.py +15557654321
```

In simulation mode, no outbound call is placed.

## Docker

```bash
docker build -t ai-call-agent .
docker run --env-file AI_Call/AI_CALL (3)/AI_CALL/.env -p 5000:5000 ai-call-agent
```

Docker builds the application from the repository root.

## Project Layout

```text
AI_Call/
└── AI_CALL (3)/
    └── AI_CALL/
        ├── app.py               # Flask application and conversation routes
        ├── call.py              # Outbound call entry point
        ├── knowledge_base.py    # Courses and frequently asked answers
        ├── question_answerer.py # Question routing and answer generation
        ├── sales_intelligence.py# Conversation prompts and objections
        ├── course_booking.py    # Course, date, and time parsing
        ├── booking_system.py    # Booking persistence
        ├── static/              # Dashboard assets
        └── templates/           # Dashboard template
```

## Testing

```bash
python -m pytest
```

Tests should mock Twilio and external network calls. Keep credentials out of test fixtures.

## Security

- Keep Twilio credentials only in `.env`
- Use HTTPS for all Twilio webhooks
- Restrict simulation and test features outside production
- Validate and redact phone numbers and student data
- Review Twilio webhook signatures before handling sensitive production traffic

## License

Licensed under the MIT License. See [LICENSE](LICENSE).