from datetime import datetime

from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=["http://localhost:8080"])

# Route to serve the frontend HTML pa


# API endpoint that returns a JSON message
@app.route("/api/message")
def get_message():
    message_data = {
        "message": "Hello from Flask Backend!",
        "timestamp": f"{datetime.now()}",
    }
    return jsonify(message_data)


if __name__ == "__main__":
    # You can change the port if needed, e.g., port=5001
    app.run(debug=True)
