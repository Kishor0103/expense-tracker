from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from models import Transaction as TransactionModel, Base
from schemas import TransactionCreate, Transaction
from db import get_db, engine

router = APIRouter()

# Create the tables if they don't exist
Base.metadata.create_all(bind=engine)

# Get all transactions
@router.get("/")
def get_transactions(db: Session = Depends(get_db)):
    return db.query(TransactionModel).all()

# Create a transaction
@router.post("/")
def create_transaction(transaction: TransactionCreate, db: Session = Depends(get_db)):
    db_tx = TransactionModel(**transaction.dict())
    db.add(db_tx)
    db.commit()
    db.refresh(db_tx)
    return db_tx

# Delete a transaction
@router.delete("/{tx_id}")
def delete_transaction(tx_id: int, db: Session = Depends(get_db)):
    tx = db.query(TransactionModel).filter(TransactionModel.id == tx_id).first()
    if not tx:
        raise HTTPException(status_code=404, detail="Transaction not found")
    db.delete(tx)
    db.commit()
    return {"detail": "Transaction deleted"}
