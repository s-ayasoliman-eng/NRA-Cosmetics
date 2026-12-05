
function loadMonthlyChart() {
    fetch("/api/monthly-sales")
        .then(response => response.json())
        .then(data => {
            updateMonthlyChart(data);
        })
        .catch(error => console.error("Error:", error));
}

function updateMonthlyChart(data) {
    am5.ready(function() {
        var root = am5.Root.new("monthlyChart");

        root.setThemes([
            am5themes_Animated.new(root)
        ]);

        var chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: true,
                panY: false,
                wheelX: "panX",
                wheelY: "zoomX"
            })
        );

        var xAxis = chart.xAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "month",
                renderer: am5xy.AxisRendererX.new(root, {})
            })
        );

        var yAxis = chart.yAxes.push(
            am5xy.ValueAxis.new(root, {
                renderer: am5xy.AxisRendererY.new(root, {})
            })
        );

        var series = chart.series.push(
            am5xy.LineSeries.new(root, {
                name: "Revenue",
                xAxis: xAxis,
                yAxis: yAxis,
                categoryXField: "month",
                valueYField: "revenue",
                tooltip: am5.Tooltip.new(root, {
                    labelText: "Month: {categoryX}\nRevenue: ${valueY}"
                })
            })
        );

        series.strokes.template.setAll({
            stroke: am5.color(0xD88FA8),
            strokeWidth: 3
        });

        series.bullets.push(function() {
            return am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, {
                    radius: 5,
                    fill: am5.color(0xB97891)
                })
            });
        });

        xAxis.data.setAll(data);
        series.data.setAll(data);

        chart.set("cursor", am5xy.XYCursor.new(root, {
            behavior: "zoomX"
        }));

        series.appear(1000);
        chart.appear(1000, 100);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    loadMonthlyChart();
});
