from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return("first api is build with roter /")

@app.get("/about")
def about():
    return{"key":"adarsh"}
@app.get("/sum")
def get_sum(a: int, b: int):
     return{"sum":a+b}
@app.get("/end")
def back():
    return{"message":"go back to learning"}