# Expense Tracker

A full-stack expense tracking application built with FastAPI (backend) and React (frontend).

## Features

- Add, view, and delete transactions
- Categorize expenses (e.g., Food, Transport, Rent)
- View summary charts and totals
- SQLite database for data persistence

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, Pydantic, Uvicorn
- **Frontend**: React, Vite, Tailwind CSS
- **Database**: SQLite

## Installation

### Backend

1. Navigate to the backend directory:
   ```
   cd expense-tracker/backend
   ```

2. Install dependencies:
   ```
   pip install fastapi uvicorn sqlalchemy pydantic
   ```

3. Run the backend:
   ```
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend

1. Navigate to the frontend directory:
   ```
   cd expense-tracker/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the frontend:
   ```
   npm run dev
   ```

## Usage

1. Start the backend server (runs on http://localhost:8000)
2. Start the frontend server (runs on http://localhost:5173)
3. Open the frontend in your browser
4. Add transactions using the form
5. View transactions in the list
6. See summary charts and totals

## API Endpoints

- `GET /transactions/` - Get all transactions
- `POST /transactions/` - Create a new transaction
- `DELETE /transactions/{id}` - Delete a transaction by ID

## Project Structure

```
expense-tracker/
├── backend/
│   ├── main.py          # FastAPI app
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   ├── db.py            # Database configuration
│   └── routes/
│       └── transactions.py  # Transaction routes
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── components/
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── TransactionList.jsx
│   │   │   └── SummaryCharts.jsx
│   │   └── pages/
│   │       └── Dashboard.jsx
│   ├── package.json
│   └── vite.config.js
└── docs/
    └── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
