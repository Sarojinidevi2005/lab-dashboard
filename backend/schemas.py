from pydantic import BaseModel
from typing import List, Optional
from datetime import date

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
    equipmentName: str
    labName: str
    category: str
    quantity: int
    condition: str
    purchaseDate: str
    status: str


# Lab booking schema
class LabBooking(BaseModel):
   name: str
   email: str
   phone_number: str
   organization_name: str
   usertype: str
   labtype: str
   booking_date:date
   timeslot: str
   duration: str
   purpose: str
   numberofparticipants: int
   equipmentrequired: Optional[List[str]] = []
   additionalnotes: Optional[str] = ""
    

