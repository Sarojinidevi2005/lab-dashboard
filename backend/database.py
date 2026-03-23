from pymongo import MongoClient 

MONGO_URL = "mongodb://localhost:27017"
client = MongoClient(MONGO_URL)

db= client["labData"]

collaboration_collection = db["collaboration"]
profile_collection = db["profile"]
equipment_collection = db["equipment"]
labbooking_collection = db["labbooking"]
dashboard_collection = db["dashboard"]


