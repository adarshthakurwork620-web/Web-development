from fastapi import FastAPI

app = FastAPI()

customer_db = {
    100: {"name": "Adarsh", "amount": "2000"},
    101: {"name": "Aman", "amount": "4000"},
    102: {"name": "saijee", "amount": "3000"}
}

# path parameters

@app.get("/customer/{customer_id}")
def get_of_customer_id(customer_id: int):
    a = customer_db.get(customer_id, {})
    return {"name": a.get("name", "Unknown"),
            "amount": a.get("amount", "Unknown")}