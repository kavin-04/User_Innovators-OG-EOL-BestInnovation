from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
# Import your custom modules
from data_loader import load_products
from low_demand import calculate_low_demand
# ML logic provided by developer
from webs import analyze_product_url 

app = Flask(__name__)
# Enable CORS for all routes and origins to fix "Failed to Fetch"
CORS(app, resources={r"/*": {"origins": "*"}})

# PERSISTENT USER REGISTRY (Simulated Database)
users_db = {} 

print("--- INITIALIZING DATASET (335K ROWS) ---")
df_raw = load_products("amazon-products.csv")
df_processed = calculate_low_demand(df_raw)

def get_market_tag(score):
    if 65 <= score < 75: return "STAGNANT_INVENTORY"
    elif 75 <= score < 85: return "DEMAND_DECAY"
    elif 85 <= score <= 100: return "CRITICAL_SUNSET"
    return "STABLE"

df_processed['market_status'] = df_processed['low_demand_score'].apply(get_market_tag)
print("--- SYSTEM READY ---")

# --- NEW ML ANALYSIS ROUTE ---
@app.route("/analyze-product", methods=["POST", "OPTIONS"])
def analyze_product():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json()
    if not data or "url" not in data:
        return jsonify({"error": "URL_REQUIRED"}), 400
    
    try:
        # Calls the updated universal analyzer from webs.py
        result = analyze_product_url(data["url"])
        
        # Calculate market status based on existing system tags
        def get_market_tag(score):
            if 65 <= score < 75: return "STAGNANT_INVENTORY"
            elif 75 <= score < 85: return "DEMAND_DECAY"
            elif 85 <= score <= 100: return "CRITICAL_SUNSET"
            return "STABLE"
            
        result["market_status"] = get_market_tag(result["low_demand_score"])
        return jsonify(result)
        
    except Exception as e:
        # Logs specific timeout or connection errors to terminal
        print(f"DIAGNOSTIC_FAILURE: {str(e)}")
        return jsonify({"error": f"SYSTEM_TIMEOUT_OR_BLOCKED: {str(e)}"}), 500
# --- AUTHENTICATION ROUTES ---
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    if email in users_db:
        return jsonify({"message": "ACCOUNT_ALREADY_EXISTS"}), 400
    users_db[email] = password
    return jsonify({"message": "ENROLLMENT_SUCCESSFUL", "user": {"email": email, "name": email.split('@')[0]}})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    if email in users_db and users_db[email] == password:
        return jsonify({
            "message": "ACCESS_AUTHORIZED", 
            "user": {"email": email, "name": email.split('@')[0]}
        })
    return jsonify({"message": "IDENTITY_NOT_FOUND"}), 401

# --- DATA ROUTES ---
@app.route("/low-demand-products")
def low_demand_products():
    pool = df_processed[df_processed["low_demand_score"] >= 65]
    balanced_mix = pool.sample(min(len(pool), 40)) 
    return jsonify(balanced_mix[["ap_id", "name", "low_demand_score", "market_status"]].to_dict(orient="records"))

@app.route("/sunset-protocol-data")
def sunset_data():
    critical = df_processed[df_processed["low_demand_score"] >= 85].head(15)
    return jsonify(critical.to_dict(orient="records"))

if __name__ == "__main__":
    # Ensure the app runs on port 5000 to match your frontend fetch calls
    app.run(host="127.0.0.1", port=5000, debug=True)