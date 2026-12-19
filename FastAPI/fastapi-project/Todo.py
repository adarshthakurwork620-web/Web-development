from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()
class todo(BaseModel):
    task:str
    done:bool

Todo_db=[]

@app.post("/todo")
def create_todo(Todo:todo):
    Todo_db.append(Todo.dict())
    return{"message": "Todo added", "todo": Todo}

@app.get("/todos")
def get_all_todos():
    return{"task": Todo_db}

@app.get("/todo/{Todo_id}")
def  get_specific_todo(Todo_id:int):
    if Todo_id < len(Todo_db):
        return{"todo":Todo_db[Todo_id]}
    else:
        return{"massages":"out of the range"}