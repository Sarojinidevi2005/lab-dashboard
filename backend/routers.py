from fastapi import APIRouter
from database import (
    profile_collection,
    collaboration_collection,
    equipment_collection,
    labbooking_collection
)
from schemas import Profile, Collaboration, Equipment, LabBooking
from bson import ObjectId

router = APIRouter()


# PROFILE

@router.get("/profile")
def get_profiles():
    profiles = list(profile_collection.find())
    for p in profiles:
        p["_id"] = str(p["_id"])
    return profiles


@router.post("/profile")
def create_profile(data: Profile):
    result = profile_collection.insert_one(data.dict())
    return {
        "message": "Profile created",
        "_id": str(result.inserted_id)
    }

@router.put("/profile/{id}")
def update_profile(id: str, data: Profile):
    profile_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": data.dict()}
    )
    return {"message": "Profile updated"}


@router.delete("/profile/{id}")
def delete_profile(id: str):
    result = profile_collection.delete_one({"_id": ObjectId(id)})

    if result.deleted_count == 1:
        return {"message": "Profile deleted"}
    else:
        return {"message": "Profile not found"}


# COLLABORATION
@router.get("/collaboration")
def get_collaboration():
    collaborations = list(collaboration_collection.find())
    for c in collaborations:
        c["_id"] = str(c["_id"])
    return collaborations
    


@router.post("/collaboration")
def create_collaboration(data: Collaboration):
    collaboration_collection.insert_one(data.dict())
    return {"message": "Added"}



@router.put("/collaboration/{id}")
def update_collaboration(id: str, data: Collaboration):
    collaboration_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": data.dict()}
    )
    return {"message": "Updated"}


# EQUIPMENT
@router.get("/equipment")
def get_equipment():
    collaborations = list(collaboration_equipment.find())
    for e in equipment:
        e["_id"] = str(e["_id"])
    return equipment

@router.post("/equipment")
def add_equipment(data: Equipment):
    equipment_collection.insert_one(data.dict())
    return {"message": "Added"}


# LAB BOOKING
@router.post("/labbooking")
def book_lab(data: LabBooking):
    labbooking_collection.insert_one(data.dict())
    return {"message": "Booked"}
