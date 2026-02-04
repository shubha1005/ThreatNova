from datetime import datetime
import uuid
from database.mongo import pcap_collection

def add_pcap(filename, file_path, file_size):
    pcap = {
        "pcap_id": str(uuid.uuid4()),
        "filename": filename,
        "path": file_path,
        "size_kb": round(file_size / 1024, 2),
        "uploaded_at": datetime.utcnow().isoformat()
    }

    pcap_collection.insert_one(pcap)
    return pcap

def get_all_pcaps():
    pcaps = list(pcap_collection.find({}, {"_id": 0}))
    return pcaps

def delete_pcap(pcap_id):
    pcap = pcap_collection.find_one({"pcap_id": pcap_id}, {"_id": 0})
    if not pcap:
        return None
    

    pcap_collection.delete_one({"pcap_id": pcap_id})
    return pcap

def get_pcap_by_id(pcap_id):
    return pcap_collection.find_one(
        {"pcap_id": pcap_id},
        {"_id": 0}
    )





# import uuid
# from datetime import datetime

# PCAP_STORE = []

# def add_pcap(filename, file_path, file_size):
#     pcap = {
#         "pcap_id": str(uuid.uuid4()),
#         "filename": filename,
#         "path": file_path,
#         "size_kb": round(file_size / 1024, 2),
#         "uploaded_at": datetime.utcnow().isoformat()
#     }
#     PCAP_STORE.append(pcap)
#     return pcap

# def get_all_pcaps():
#     return PCAP_STORE

# def delete_pcap(pcap_id):
#     for pcap in PCAP_STORE:
#         if pcap["pcap_id"] == pcap_id:
#             PCAP_STORE.remove(pcap)
#             return pcap
#     return None
