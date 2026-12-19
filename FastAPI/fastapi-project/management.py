# Mini_User_Management_API
from fastapi import FastAPI
from pydantic import BaseModel

app =FastAPI()
user_db={}
class User(BaseModel):
    name: str
    age: int

@app.post("/user/{user_id}")
def creat(a:User,user_id:int):
    user_db[user_id] = a.dict()
    return{"message":"User data store", 
           "user_id":user_id ,
           "name":a.name,
           "age":a.age}

@app.get("/user/{user_id}")
def data(user_id:int):
    a=user_db.get(user_id,{})
    return{"user id": user_id,
            "name": a.get("name", "Unknown"),
            "age": a.get("age", "Unknown")}
