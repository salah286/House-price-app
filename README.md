# House-price-app
House Price Prediction

Project Overview

This project predicts house prices using Machine Learning.

Steps

1. Data Preparation
    Load and clean the house price dataset and handle missing and incorrect values.
2. EDA
    Analyze the data using charts and visualizations to understand the relationship between the features and house prices.
3. Feature Engineering
    Prepare the numerical and categorical features to be used by the Machine Learning models.
4. Model Training
    Train and compare two models:
    * Linear Regression
    * Random Forest Regressor
5. Model Evaluation
    Compare the models using:
    * MAE
    * RMSE
    * R²
6. Model Export
    Save the trained model as house_price.pkl and the available locations as locations.json.
7. Backend
    Build a FastAPI backend that receives property information and returns the predicted price.
8. Frontend
    Build a React + TypeScript frontend where the user enters the property information and gets the predicted price.

⸻

Project Structure

House-Price-Project/
│
├── back/
│   ├── app/
│   ├── models/
│   │   ├── house_price.pkl
│   │   └── locations.json
│   ├── tests/
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── notebooks/
│   └── house_price_model.ipynb
│
├── .gitignore
└── README.md

⸻

How to Run

Backend

Open CMD inside the project folder:

cd back

Create the virtual environment:

python -m venv .venv

Activate it on Windows:

.venv\Scripts\activate

Install the requirements:

pip install -r requirements.txt

Run the backend:

uvicorn app.main:app --reload

Backend:

http://localhost:8000

⸻

Frontend

Open another CMD:

cd frontend

Install dependencies:

npm install

Run the frontend:

npm run dev

Frontend:

http://localhost:5173

The user can then enter the property details and get the predicted house price.
