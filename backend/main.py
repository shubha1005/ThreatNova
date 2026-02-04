from flask import Flask
from flask_cors import CORS
from pcap_manager.pcap_routes import pcap_bp
from packet_analyzer.analyzer_routes import analyzer_bp



app = Flask(__name__)

CORS(
    app,
    resources={r"/*": {"origins": "http://localhost:5173"}}
)

app.register_blueprint(pcap_bp, url_prefix="/api")
app.register_blueprint(analyzer_bp, url_prefix="/api")

@app.route("/")
def home():
    return {"message": "ThreatNova Backend Running"}

if __name__ == "__main__":
    app.run(debug=True)
