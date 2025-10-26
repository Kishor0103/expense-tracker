from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.transactions import router as transactions_router

app = FastAPI(title="Expense Tracker Backend")

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include transaction routes
app.include_router(transactions_router, prefix="/transactions")

@app.get("/")
def root():
    return {"message": "Expense Tracker Backend Running!"}
