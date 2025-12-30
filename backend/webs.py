import requests
from bs4 import BeautifulSoup
import re
import json
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

# ------------------ SCORING LOGIC ------------------

def calculate_low_demand_score(rating, price):
    # Logic based on your Streamlit snippet
    score = 0
    if rating >= 4.5: score += 15
    elif rating >= 4.0: score += 30
    elif rating >= 3.5: score += 55
    elif rating >= 3.0: score += 70
    else: score += 85

    if price:
        if price > 50000: score += 10
        elif price > 20000: score += 5
    return min(score, 100)

# ------------------ NETWORK LAYER ------------------

def normalize_url(url):
    if not url.startswith("http"):
        url = "https://" + url
    return url

def fetch_html(url):
    session = requests.Session()
    # Retry strategy to handle unstable retail nodes
    retries = Retry(
        total=3,
        backoff_factor=1,
        status_forcelist=[500, 502, 503, 504],
        raise_on_status=False
    )
    session.mount("https://", HTTPAdapter(max_retries=retries))

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9"
    }
    # Increased timeout to 25s for all e-commerce platforms
    response = session.get(url, headers=headers, timeout=(5, 25))
    response.raise_for_status()
    return response.text

# ------------------ EXTRACTION LOGIC ------------------

def extract_universal_data(html, url):
    soup = BeautifulSoup(html, "html.parser")
    data = {"name": None, "price": None, "rating": 3.5, "name_source": "fallback"}

    # 1. JSON-LD Extraction (Universal standard)
    schemas = soup.find_all("script", type="application/ld+json")
    for schema in schemas:
        try:
            content = json.loads(schema.string)
            items = content if isinstance(content, list) else [content]
            for item in items:
                if item.get("@type") == "Product":
                    if item.get("name"):
                        data["name"] = item["name"]
                        data["name_source"] = "json-ld"
                    if "offers" in item:
                        price = item["offers"].get("price") or item["offers"].get("lowPrice")
                        if price: data["price"] = int(float(str(price).replace(",", "")))
                    if "aggregateRating" in item:
                        data["rating"] = float(item["aggregateRating"].get("ratingValue", 3.5))
                    break
        except: continue

    # 2. Fallbacks
    if not data["name"]:
        og = soup.find("meta", property="og:title")
        if og:
            data["name"] = og.get("content")
            data["name_source"] = "og-title"

    return data

# --- THE MISSING EXPORT FUNCTION ---
def analyze_product_url(url):
    normalized_url = normalize_url(url)
    html = fetch_html(normalized_url)
    info = extract_universal_data(html, normalized_url)
    score = calculate_low_demand_score(info["rating"], info["price"])
    
    return {
        "product_name": info["name"] or "Unknown Subject",
        "rating": info["rating"],
        "price": info["price"],
        "low_demand_score": score,
        "name_source": info["name_source"]
    }