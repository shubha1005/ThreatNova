from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["threatnova_db"]

pcap_collection = db["pcaps"]
