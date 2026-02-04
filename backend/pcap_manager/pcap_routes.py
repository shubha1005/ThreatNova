# import os
# from flask import Blueprint, request, jsonify
# from werkzeug.utils import secure_filename
# from database.pcap_db import add_pcap, get_all_pcaps, delete_pcap

# pcap_bp = Blueprint("pcap_bp", __name__)

# # -------- Paths --------
# BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# UPLOAD_FOLDER = os.path.join(BASE_DIR, "..", "pcaps", "uploads")
# UPLOAD_FOLDER = os.path.abspath(UPLOAD_FOLDER)

# os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# # -------- Config --------
# ALLOWED_EXTENSIONS = {"pcap", "pcapng"}

# def allowed_file(filename):
#     return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

# # -------- Routes --------

# # 🔹 UPLOAD PCAP
# @pcap_bp.route("/pcaps", methods=["POST"])
# def upload_pcap():
#     if "file" not in request.files:
#         return jsonify({"error": "No file provided"}), 400

#     file = request.files["file"]

#     if file.filename == "":
#         return jsonify({"error": "Empty filename"}), 400

#     if not allowed_file(file.filename):
#         return jsonify({"error": "Invalid file type"}), 400

#     filename = secure_filename(file.filename)
#     file_path = os.path.join(UPLOAD_FOLDER, filename)

#     file.save(file_path)
#     file_size = os.path.getsize(file_path)

#     pcap_doc = add_pcap(filename, file_path, file_size)

#     # 🔥 Convert MongoDB ObjectId → string
#     if "_id" in pcap_doc:
#         pcap_doc["_id"] = str(pcap_doc["_id"])

#     return jsonify({
#         "message": "PCAP uploaded successfully",
#         "pcap": pcap_doc
#     }), 201


# # 🔹 LIST ALL PCAPS
# @pcap_bp.route("/pcaps", methods=["GET"])
# def list_pcaps():
#     pcaps = get_all_pcaps()

#     for p in pcaps:
#         if "_id" in p:
#             p["_id"] = str(p["_id"])

#     return jsonify(pcaps), 200


# # 🔹 DELETE PCAP
# @pcap_bp.route("/pcaps/<pcap_id>", methods=["DELETE"])
# def remove_pcap(pcap_id):
#     deleted = delete_pcap(pcap_id)

#     if not deleted:
#         return jsonify({"error": "PCAP not found"}), 404

#     return jsonify({"message": "PCAP deleted successfully"}), 200


import os
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from database.pcap_db import add_pcap, get_all_pcaps, delete_pcap

pcap_bp = Blueprint("pcap_bp", __name__)

# ---------------- PATH SETUP ----------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "..", "pcaps", "uploads")
UPLOAD_FOLDER = os.path.abspath(UPLOAD_FOLDER)

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = {"pcap", "pcapng"}

# ---------------- HELPERS ----------------
def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

# ---------------- ROUTES ----------------

# ✅ 1. Upload PCAP
@pcap_bp.route("/pcaps", methods=["POST"])
def upload_pcap():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400

    if not allowed_file(file.filename):
        return jsonify({"error": "Invalid file type"}), 400

    filename = secure_filename(file.filename)
    file_path = os.path.join(UPLOAD_FOLDER, filename)

    file.save(file_path)
    file_size = os.path.getsize(file_path)

    pcap_doc = add_pcap(filename, file_path, file_size)

    # 🔥 Remove MongoDB ObjectId before returning JSON
    pcap_doc.pop("_id", None)

    return jsonify({
        "message": "PCAP uploaded successfully",
        "pcap": pcap_doc
    }), 201


# ✅ 2. List All PCAPs
@pcap_bp.route("/pcaps", methods=["GET"])
def list_pcaps():
    pcaps = get_all_pcaps()
    return jsonify({
        "total_pcaps": len(pcaps),
        "pcaps": pcaps
    }), 200


# ✅ 3. Delete PCAP
@pcap_bp.route("/pcaps/<pcap_id>", methods=["DELETE"])
def remove_pcap(pcap_id):
    pcap = delete_pcap(pcap_id)

    if not pcap:
        return jsonify({"error": "PCAP not found"}), 404

    # Remove file from disk
    if os.path.exists(pcap["path"]):
        os.remove(pcap["path"])

    return jsonify({
        "message": "PCAP deleted successfully",
        "pcap": pcap
    }), 200
