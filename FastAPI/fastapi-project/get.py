db={
    1:"adarsh",
    2:"rahul"
}

from fastapi import FastAPI

app=FastAPI()

@app.get("/user/{user_id}")
def read_user(user_id:int):
    a=db.get(user_id,"Unknow")
    return{"user id": user_id,
           "name":a}