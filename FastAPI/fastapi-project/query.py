from fastapi import FastAPI

app=FastAPI()

all_student =[
    {"id":100 , "name":"Adarsh" , "condition":"fail"},
    {"id":101 , "name":"saijee" , "condition":"pass"},
    {"id":102 , "name":"vipul" , "condition":"pass"},
    {"id":103 , "name":"aman" , "condition":"fail"}
]

@app.get("/item")
def get_student(id:int , name:str):
    filte = [
        i for i in all_student
        if i["id"] == id and i["name"] == name
    ]
    return {
        "id":id,
        "name":name,
        "count":len(filte),
        "result": filte
        }
        
    