from sqlalchemy import Column, Integer, String, Float, Date
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from db import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    amount = Column(Float, nullable=False)
    category = Column(String, index=True)
    date = Column(String, nullable=False)
    note = Column(String, default="")
