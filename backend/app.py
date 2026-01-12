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
