from fastapi import FastAPI
from pydantic import BaseModel

class User(BaseModel):
    name: str
    age: int

app = FastAPI()

@app.post("/user")
def id(a:User):
    return{"name":a.name , "age":a.age}
