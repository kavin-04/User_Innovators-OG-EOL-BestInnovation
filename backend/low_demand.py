import pandas as pd

def calculate_low_demand(df):
    df = df.copy()

    # 1. CATEGORY-WISE NORMALIZATION
    for sub_cat in df["sub_category"].unique():
        subset = df[df["sub_category"] == sub_cat]
        max_reviews = subset["no_of_ratings"].max()
        if max_reviews > 0:
            df.loc[subset.index, "normalized_reviews"] = subset["no_of_ratings"] / max_reviews
        else:
            df.loc[subset.index, "normalized_reviews"] = 0.0

    # 2. CALCULATE DEMAND (0-100)
    # If a product has 0 reviews and 0 ratings, demand_score is 0.
    df["demand_score"] = (df["normalized_reviews"] * 60) + (df["ratings"] / 5 * 40)

    # 3. PRICE PRESSURE (Relative to average)
    avg_price = df.groupby("sub_category")["actual_price_(inr)"].transform("mean")
    # We allow Price Pressure to vary more significantly
    df["price_ratio"] = (df["actual_price_(inr)"] / avg_price)

    # 4. FINAL CALCULATION WITH FINER GRADIENTS
    # We start with a base risk of 90 for low-demand items, 
    # then subtract for demand and add for price.
    df["low_demand_score"] = (
        90 
        - (df["demand_score"] * 0.8) 
        + (df["price_ratio"] * 5)
    ).clip(0, 100)

    return df