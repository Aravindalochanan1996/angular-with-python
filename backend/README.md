# Python Flask Backend

This is a simple Flask backend service that integrates with the Angular frontend.

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Backend

To start the Flask server:
```bash
python app.py
```

The server will run on `http://localhost:5000`

## API Endpoints

- **GET** `/api/greeting` - Returns a greeting message from the Python backend

## Features

- CORS enabled for Angular frontend integration
- Simple greeting endpoint with print statement logging
- Debug mode enabled for development

## Files

- `app.py` - Main Flask application
- `requirements.txt` - Python dependencies
