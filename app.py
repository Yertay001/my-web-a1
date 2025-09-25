
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=["http://localhost:8080"])

@app.route("/api/message")
def get_message():
    message_data = {
        "message": "Hello from Yertay",
    }
    return jsonify(message_data)

if __name__ == "__main__":
    app.run(debug=True)