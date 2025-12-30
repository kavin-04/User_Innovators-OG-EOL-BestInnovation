def match_reverse_demand(df, category, sub_category, max_price, keyword):
    filtered = df[
        (df["main_category"] == category) &
        (df["sub_category"] == sub_category) &
        (df["actual_price_(inr)"] <= max_price) &
        (df["name"].str.contains(keyword, case=False))
    ]

    return filtered
def aggregate_demand(matched_products, user_count, threshold=5):
    batch_active = user_count >= threshold

    return {
        "users_interested": user_count,
        "threshold": threshold,
        "batch_activated": batch_active,
        "products": matched_products[["ap_id", "name", "actual_price_(inr)"]].to_dict(orient="records")
    }
    