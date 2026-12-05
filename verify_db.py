import sqlite3

conn = sqlite3.connect("cosmetics.db")
cursor = conn.cursor()

# Check number of products
cursor.execute("SELECT COUNT(*) FROM Products")
print("Products:", cursor.fetchone()[0])

# Check number of sales
cursor.execute("SELECT COUNT(*) FROM Sales")
print("Sales:", cursor.fetchone()[0])

# Display sample sales with product names
cursor.execute("""
SELECT
    Sales.sale_id,
    Sales.branch_name,
    Products.product_name,
    Sales.amount
FROM Sales
JOIN Products
ON Sales.product_id = Products.product_id
LIMIT 5
""")

print("\nSample Sales:")
for row in cursor.fetchall():
    print(row)

conn.close()