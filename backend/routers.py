from fastapi import APIRouter
from database import (
    profile_collection,
    collaboration_collection,
    equipment_collection,
    labbooking_collection,
    dashboard_collection 
)
from schemas import Profile, Collaboration, Equipment, LabBooking
from bson import ObjectId
from fastapi import HTTPException

router = APIRouter()

def serialize_equipment(item):
    return {
        "_id": str(item["_id"]),
        "equipmentName": item.get("equipmentName", ""),
        "labName": item.get("labName", ""),
        "category": item.get("category", ""),
        "quantity": item.get("quantity", 0),
        "condition": item.get("condition", ""),
        "purchaseDate": item.get("purchaseDate", ""),
        "status": item.get("status", ""),
    }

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

@router.delete("/collaboration/{id}")
def delete_collaboration(id: str):
    result = collaboration_collection.delete_one({"_id": ObjectId(id)})

    if result.deleted_count == 1:
        return {"message": "Deleted"}
    else:
        return {"message": "Not found"}




#equipment

@router.get("/equipment")
def get_all_equipment():
    equipment = list(equipment_collection.find())
    return [serialize_equipment(item) for item in equipment]


@router.post("/equipment")
def add_equipment(equipment: Equipment):
    equipment_data = equipment.dict()

    result = equipment_collection.insert_one(equipment_data)

    new_item = equipment_collection.find_one({"_id": result.inserted_id})

    return serialize_equipment(new_item)


@router.put("/equipment/{equipment_id}")
def update_equipment(equipment_id: str, equipment: Equipment):
    if not ObjectId.is_valid(equipment_id):
        raise HTTPException(status_code=400, detail="Invalid equipment ID")

    existing = equipment_collection.find_one({"_id": ObjectId(equipment_id)})
    if not existing:
        raise HTTPException(status_code=404, detail="Equipment not found")

    updated_data = equipment.dict()

    equipment_collection.update_one(
        {"_id": ObjectId(equipment_id)},
        {"$set": updated_data}
    )

    updated_item = equipment_collection.find_one({"_id": ObjectId(equipment_id)})

    return serialize_equipment(updated_item)


@router.delete("/equipment/{equipment_id}")
def delete_equipment(equipment_id: str):
    if not ObjectId.is_valid(equipment_id):
        raise HTTPException(status_code=400, detail="Invalid equipment ID")

    existing = equipment_collection.find_one({"_id": ObjectId(equipment_id)})
    if not existing:
        raise HTTPException(status_code=404, detail="Equipment not found")

    equipment_collection.delete_one({"_id": ObjectId(equipment_id)})

    return {"message": "Equipment deleted successfully"}

# LAB BOOKING
@router.get("/labbooking")
def get_labbooking():   
    labbookings = list(labbooking_collection.find())
    for lb in labbookings:
        lb["_id"] = str(lb["_id"])
    return labbookings

@router.post("/labbooking")
def book_lab(data: LabBooking):

    booking_data = data.dict()

    # convert date to string
    booking_data["booking_date"] = str(booking_data["booking_date"])

    result = labbooking_collection.insert_one(booking_data)

    return {
        "message": "Lab Booked Successfully",
        "id": str(result.inserted_id)
    }




@router.put("/labbooking/{id}")
def update_labbooking(id: str, data: LabBooking):
    try:
        update_data = data.dict()

        # Convert date to string
        if isinstance(update_data.get("booking_date"), (str, type(None))):
            pass
        else:
            update_data["booking_date"] = str(update_data["booking_date"])

        labbooking_collection.update_one(
            {"_id": ObjectId(id)},
            {"$set": update_data}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Update failed: {e}")

    return {"message": "Updated successfully"}

@router.delete("/labbooking/{id}")
def delete_labbooking(id: str):
    result = labbooking_collection.delete_one({"_id": ObjectId(id)})

    if result.deleted_count == 1:
        return {"message": "Deleted"}
    else:
        return {"message": "Not found"}

# 