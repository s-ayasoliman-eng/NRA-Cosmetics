import pandas as pd
import sqlite3

# Read the CSV file
df = pd.read_csv("cosmetics_sales_data.csv")

# Rename columns
df = df.rename(columns={
    "Sales Person": "sales_person",
    "Country": "branch_name",
    "Product": "product_name",
    "Date": "sale_date",
    "Amount ($)": "amount",
    "Boxes Shipped": "boxes_shipped"
})

# Connect to SQLite database
conn = sqlite3.connect("cosmetics.db")
cursor = conn.cursor()
cursor.execute("PRAGMA foreign_keys = ON")

# Create Products table
cursor.execute("""
CREATE TABLE IF NOT EXISTS Products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT UNIQUE
)
""")

# Create Sales table
cursor.execute("""
CREATE TABLE IF NOT EXISTS Sales (
    sale_id INTEGER PRIMARY KEY AUTOINCREMENT,
    sales_person TEXT,
    branch_name TEXT,
    product_id INTEGER,
    sale_date TEXT,
    amount REAL,
    boxes_shipped INTEGER,
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
)
""")

# Insert unique products
products = df["product_name"].unique()

for product in products:
    cursor.execute(
        "INSERT OR IGNORE INTO Products (product_name) VALUES (?)",
        (product,)
    )
cursor.execute("DELETE FROM Sales")
# Insert sales records
for _, row in df.iterrows():
    cursor.execute(
        "SELECT product_id FROM Products WHERE product_name = ?",
        (row["product_name"],)
    )

    product_id = cursor.fetchone()[0]

    cursor.execute("""
        INSERT INTO Sales
        (sales_person, branch_name, product_id, sale_date, amount, boxes_shipped)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        row["sales_person"],
        row["branch_name"],
        product_id,
        row["sale_date"],
        row["amount"],
        row["boxes_shipped"]
    ))

# Save changes
conn.commit()
conn.close()

print("Database created successfully!")