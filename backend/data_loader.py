import pandas as pd
import os

def load_products(csv_filename):
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, csv_filename)

    df = pd.read_csv(csv_path)

    # Normalize column names
    df.columns = [c.strip().lower().replace(" ", "_") for c in df.columns]

    # ---- SAFE NUMERIC CLEANING ----

    df["actual_price_(inr)"] = (
        pd.to_numeric(
            df["actual_price_(inr)"]
            .astype(str)
            .str.replace(",", "", regex=False),
            errors="coerce"
        )
        .fillna(0)
        .astype(int)
    )

    df["discount_price_(inr)"] = (
        pd.to_numeric(
            df["discount_price_(inr)"]
            .astype(str)
            .str.replace(",", "", regex=False),
            errors="coerce"
        )
        .fillna(0)
        .astype(int)
    )

    df["no_of_ratings"] = (
        pd.to_numeric(
            df["no_of_ratings"]
            .astype(str)
            .str.replace(",", "", regex=False),
            errors="coerce"
        )
        .fillna(0)
        .astype(int)
    )

    # --------------------------------

    return df
