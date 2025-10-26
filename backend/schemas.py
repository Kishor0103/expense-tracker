from pydantic import BaseModel

class TransactionBase(BaseModel):
    amount: float
    category: str
    date: str
    note: str | None = ""

class TransactionCreate(TransactionBase):
    pass

class Transaction(TransactionBase):
    id: int
    class Config:
        from_attributes = True
