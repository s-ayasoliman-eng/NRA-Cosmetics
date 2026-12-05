
fetch("/api/summary")
    .then(response => response.json())
    .then(data => {
        document.getElementById("totalRevenue").textContent = data.total_revenue;
        document.getElementById("totalBoxes").textContent = data.total_boxes;
        document.getElementById("totalSales").textContent = data.total_sales;
    });
