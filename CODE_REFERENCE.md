# Code Reference

## Backend Code (Python)

### File: `backend/app.py`
```python
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/greeting', methods=['GET'])
def greeting():
    message = "Hello from Python Backend!"
    print(f"Service called - Returning message: {message}")
    return jsonify({
        'message': message,
        'status': 'success'
    })

if __name__ == '__main__':
    print("Starting Python Flask Server on http://localhost:5000")
    app.run(debug=True, port=5000)
```

### File: `backend/requirements.txt`
```
Flask==3.0.0
flask-cors==4.0.0
```

---

## Frontend Code (Angular)

### File: `src/app/backend.service.ts`
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BackendService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getGreeting(): Observable<any> {
    return this.http.get(`${this.apiUrl}/greeting`);
  }
}
```

### File: `src/app/app.ts`
```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { BackendService } from './backend.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [BackendService]
})
export class App {
  protected readonly title = signal('frontend');
  
  constructor(private backendService: BackendService) {}

  callBackend() {
    this.backendService.getGreeting().subscribe(
      (response) => {
        alert(`Alert from Backend: ${response.message}`);
        console.log('Backend response:', response);
      },
      (error) => {
        alert('Error calling backend: ' + error.message);
        console.error('Error:', error);
      }
    );
  }
}
```

### File: `src/app/app.html`
```html
<style>
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
  }

  .container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .card {
    background: white;
    padding: 40px;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: center;
  }

  h1 {
    color: #333;
    margin-bottom: 10px;
  }

  p {
    color: #666;
    margin-bottom: 30px;
  }

  button {
    padding: 12px 30px;
    font-size: 16px;
    background-color: #667eea;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  button:hover {
    background-color: #764ba2;
  }

  .status {
    margin-top: 20px;
    padding: 10px;
    border-radius: 5px;
    display: none;
  }

  .status.success {
    background-color: #d4edda;
    color: #155724;
    display: block;
  }

  .status.error {
    background-color: #f8d7da;
    color: #721c24;
    display: block;
  }
</style>

<div class="container">
  <div class="card">
    <h1>{{ title() }} - Angular & Python Integration</h1>
    <p>Click the button below to call the Python backend service</p>
    <button (click)="callBackend()">Call Python Backend</button>
  </div>
</div>

<router-outlet></router-outlet>
```

---

## Key Code Features

### Python Backend
- **CORS Enabled**: `CORS(app)` allows cross-origin requests from Angular
- **Print Logging**: `print(f"Service called - Returning message: {message}")` outputs to console
- **JSON Response**: Returns `{ message: "...", status: "success" }`

### Angular Frontend
- **Service Injection**: `BackendService` injected into component
- **HTTP Request**: `this.http.get()` calls the Python API
- **Alert Display**: `alert()` shows the response message to the user
- **Error Handling**: Catches and displays errors if backend is unavailable
- **Console Logging**: `console.log()` for debugging

---

## What Happens When Button is Clicked

1. User clicks button with `(click)="callBackend()"`
2. `callBackend()` method in `app.ts` is invoked
3. `BackendService.getGreeting()` makes HTTP GET request to `http://localhost:5000/api/greeting`
4. Python Flask receives request on the `/api/greeting` route
5. Python prints: `"Service called - Returning message: Hello from Python Backend!"`
6. Flask returns JSON: `{ "message": "Hello from Python Backend!", "status": "success" }`
7. Angular receives response in the `.subscribe()` callback
8. Alert is displayed: `"Alert from Backend: Hello from Python Backend!"`
9. Response is logged to browser console

---

## Environment Details

- **Python Version**: 3.8+ (used system Python)
- **Flask**: 3.0.0
- **Flask-CORS**: 4.0.0
- **Angular**: Latest (19)
- **Node.js**: Required for Angular development
- **npm**: Package manager for Node dependencies

All dependencies have been installed and the app is ready to run!
