FRAUDGUARD BACKEND - START HERE

1. Open VS Code and open the main Credit_Card_Fraud_Project folder.
2. Open Terminal > New Terminal.
3. Move into backend folder:
   cd backend
4. (Recommended) Create a virtual environment:
   py -m venv .venv
   .venv\Scripts\activate
5. Install packages:
   py -m pip install -r requirements.txt
6. Start the API:
   py app.py
7. Open the frontend at:
   http://127.0.0.1:5000
8. API status check:
   http://127.0.0.1:5000/api/health

IMPORTANT MODEL NOTE
The API and SQLite logging are prepared. A genuine prediction will only work after
placing your FITTED preprocessing + ML model pipeline at:
backend/models/fraud_pipeline.joblib

The saved pipeline must accept these exact input columns:
Transaction_Amount, category, city, transaction_type

Do not rename or substitute a model trained on different columns. If your existing
model uses different features, its real training notebook / column list is needed
so the API can be connected correctly. Until then the page clearly reports that
the model is not connected; it does not invent a fraud score.

SQLite prediction history is stored in backend/fraud_logs.db.
