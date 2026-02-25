from pydantic import BaseModel
from typing import List, Optional

# Profile schema
class Profile(BaseModel):
    lab_name: str
    lab_type: str
    department: str
    contact_person: str
    email: str
    mobile: str
    country: str
    state: str
    city: str
    area: str
    pincode: str
    systems: str
    systems: Optional[str] = ""
    internet: Optional[str] = ""
    facilities: Optional[List[str]] = []


# Collaboration schema
class Collaboration(BaseModel):
    company: str
    contact: str
    email: str
    industry: str
    project: str
    startDate: str
    status: str


# Equipment schema
class Equipment(BaseModel):
    nameoftheequipment: str
    numberofequipments: int


# Lab booking schema
class LabBooking(BaseModel):
    date: str
    day: str
    time: str
    mode:str
    

