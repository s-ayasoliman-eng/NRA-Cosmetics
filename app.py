
from flask import Flask, jsonify ,  render_template
import sqlite3

app = Flask(__name__)


def get_db_connection():
    conn = sqlite3.connect("cosmetics.db")
    conn.row_factory = sqlite3.Row
    return conn


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/summary")
def summary():
    conn = get_db_connection()

    result = conn.execute("""
        SELECT
            SUM(amount) AS total_revenue,
            SUM(boxes_shipped) AS total_boxes,
            COUNT(*) AS total_sales
        FROM Sales
    """).fetchone()

    conn.close()
    return jsonify(dict(result))


@app.route("/api/branches")
def branches():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT branch_name, SUM(amount) AS revenue
        FROM Sales
        GROUP BY branch_name
        ORDER BY revenue DESC
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])


@app.route("/api/products")
def products():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT Products.product_name,
               SUM(Sales.amount) AS revenue
        FROM Sales
        JOIN Products
        ON Sales.product_id = Products.product_id
        GROUP BY Products.product_name
        ORDER BY revenue DESC
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])


@app.route("/api/monthly-sales")
def monthly_sales():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT
            substr(sale_date, 1, 7) AS month,
            SUM(amount) AS revenue
        FROM Sales
        GROUP BY month
        ORDER BY month
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])


@app.route("/api/salespeople")
def salespeople():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT
            sales_person,
            SUM(amount) AS revenue
        FROM Sales
        GROUP BY sales_person
        ORDER BY revenue DESC
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])


@app.route("/api/branch-products")
def branch_products():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT
            Sales.branch_name,
            Products.product_name,
            SUM(Sales.amount) AS revenue
        FROM Sales
        JOIN Products
        ON Sales.product_id = Products.product_id
        GROUP BY Sales.branch_name, Products.product_name
        ORDER BY Sales.branch_name, Products.product_name
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])


@app.route("/api/revenue-boxes")
def revenue_boxes():
    conn = get_db_connection()

    data = conn.execute("""
        SELECT
            Sales.boxes_shipped,
            Sales.amount,
            Sales.branch_name,
            Products.product_name
        FROM Sales
        JOIN Products
        ON Sales.product_id = Products.product_id
    """).fetchall()

    conn.close()
    return jsonify([dict(row) for row in data])



if __name__ == "__main__":
    app.run(debug=True)
