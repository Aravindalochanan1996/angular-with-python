# Angular & Python Integration App

This project demonstrates the integration between an Angular frontend and a Python Flask backend.

## Project Structure

```
angular with python/
├── frontend/          # Angular application
│   ├── src/
│   │   └── app/
│   │       ├── app.ts              # Main component with service call
│   │       ├── app.html            # UI with button to call backend
│   │       ├── app.css             # Styling
│   │       └── backend.service.ts  # HTTP service to communicate with Python
│   └── ...other Angular files
│
└── backend/           # Python Flask application
    ├── app.py         # Flask server with API endpoint
    ├── requirements.txt
    └── README.md
```

## How It Works

### Frontend (Angular)
- User clicks "Call Python Backend" button on the UI
- `BackendService` makes an HTTP GET request to the Python backend
- Python returns a greeting message
- Alert is displayed on the screen showing the response

### Backend (Python)
- Flask server running on `http://localhost:5000`
- `/api/greeting` endpoint returns a JSON response
- Prints a message to the console when called

## Setup Instructions

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the Flask server:
   ```bash
   python app.py
   ```
   The server will output:
   ```
   Starting Python Flask Server on http://localhost:5000
   Service called - Returning message: Hello from Python Backend!
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Start the Angular development server:
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

3. Open your browser and go to `http://localhost:4200`

## Using the App

1. Make sure both the Python backend (port 5000) and Angular frontend (port 4200) are running
2. Click the "Call Python Backend" button
3. An alert will appear with the message: "Alert from Backend: Hello from Python Backend!"
4. Check the Python terminal - you'll see the print statement: "Service called - Returning message: Hello from Python Backend!"

## Key Features

✅ Angular frontend with TypeScript
✅ Python Flask backend with CORS enabled
✅ HTTP service for API communication
✅ Alert popup showing backend response
✅ Console logging in Python backend
✅ Simple greeting endpoint

## Troubleshooting

- **CORS Error**: Make sure Flask-CORS is installed and the backend is running
- **Connection Refused**: Ensure the Python backend is running on port 5000
- **Port Already in Use**: Change the port numbers in app.py (backend) or angular.json (frontend)
