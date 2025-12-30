import random

def simulate_seller_bids(product):
    base_price = product["actual_price_(inr)"]

    sellers = [
        {"seller": "SellerA", "price": base_price - random.randint(1000, 3000), "delivery": 7, "rating": 4.1},
        {"seller": "SellerB", "price": base_price - random.randint(2000, 4000), "delivery": 5, "rating": 4.3},
        {"seller": "SellerC", "price": base_price - random.randint(500, 2000), "delivery": 3, "rating": 4.0}
    ]

    # Score sellers
    for s in sellers:
        s["score"] = (100000 - s["price"]) * 0.5 + (10 - s["delivery"]) * 10 + s["rating"] * 10

    winner = max(sellers, key=lambda x: x["score"])
    return sellers, winner
