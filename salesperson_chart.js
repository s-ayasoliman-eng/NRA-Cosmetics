
function loadSalespersonChart() {
    fetch("/api/salespeople")
        .then(response => response.json())
        .then(data => {
            updateSalespersonChart(data);
        })
        .catch(error => console.error("Error:", error));
}

function updateSalespersonChart(data) {
    am5.ready(function() {
        var root = am5.Root.new("salespersonChart");

        root.setThemes([
            am5themes_Animated.new(root)
        ]);

        var chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false
            })
        );

        var xAxis = chart.xAxes.push(
            am5xy.ValueAxis.new(root, {
                renderer: am5xy.AxisRendererX.new(root, {})
            })
        );

        var yAxis = chart.yAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "sales_person",
                renderer: am5xy.AxisRendererY.new(root, {
                    inversed: true,
                    minGridDistance: 1
                })
            })
        );

        yAxis.get("renderer").labels.template.setAll({
            fontSize: 11,
            oversizedBehavior: "wrap",
            maxWidth: 120
        });

        var series = chart.series.push(
            am5xy.ColumnSeries.new(root, {
                xAxis: xAxis,
                yAxis: yAxis,
                valueXField: "revenue",
                categoryYField: "sales_person"
            })
        );

        series.set("tooltip", am5.Tooltip.new(root, {
            labelText: "Salesperson: {categoryY}\nRevenue: ${valueX}"
        }));

        series.columns.template.setAll({
            fill: am5.color(0xD88FA8),
            strokeOpacity: 0,
            cornerRadiusTR: 5,
            cornerRadiusBR: 5,
            height: am5.percent(65),
            tooltipText: "Salesperson: {categoryY}\nRevenue: ${valueX}"
        });

        yAxis.data.setAll(data);
        series.data.setAll(data);

        series.appear(1000);
        chart.appear(1000, 100);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    loadSalespersonChart();
});
