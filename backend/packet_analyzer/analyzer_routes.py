from flask import Blueprint, jsonify
from database.pcap_db import get_all_pcaps
from packet_analyzer.pcap_parser import parse_pcap
from packet_analyzer.pcap_parser import parse_pcap_with_layers
from database.pcap_db import get_pcap_by_id


analyzer_bp = Blueprint("analyzer_bp", __name__)

# @analyzer_bp.route("/pcaps/<pcap_id>/packets", methods=["GET"])
# def analyze_pcap(pcap_id):
#     pcaps = get_all_pcaps()
#     pcap = next((p for p in pcaps if p["pcap_id"] == pcap_id), None)

#     if not pcap:
#         return jsonify({"error": "PCAP not found"}), 404

#     packets = parse_pcap(pcap["path"])
#     return jsonify({
#         "pcap_id": pcap_id,
#         "total_packets": len(packets),
#         "packets": packets
#     })

@analyzer_bp.route("/pcaps/<pcap_id>/packets", methods=["GET"])
def analyze_pcap(pcap_id):
    pcap = get_pcap_by_id(pcap_id)
    if not pcap:
        return jsonify({"error": "PCAP not found"}), 404

    packets = parse_pcap_with_layers(pcap["path"])
    return jsonify({
        "total_packets": len(packets),
        "packets": packets
    }), 200


# @analyzer_bp.route("/pcaps/<pcap_id>/packets", methods=["GET"])
# def analyze_pcap(pcap_id):
#     pcap = get_pcap_by_id(pcap_id)
#     if not pcap:
#         return jsonify({"error": "PCAP not found"}), 404

#     packets = parse_pcap_with_layers(pcap["path"])

#     return jsonify({
#         "total_packets": len(packets),
#         "packets": packets
#     }), 200
