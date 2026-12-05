
function loadScatterChart() {
    fetch("/api/revenue-boxes")
        .then(response => response.json())
        .then(data => {
            updateScatterChart(data);
        })
        .catch(error => console.error("Error:", error));
}

function updateScatterChart(data) {
    am5.ready(function() {
        var root = am5.Root.new("scatterChart");

        root.setThemes([
            am5themes_Animated.new(root)
        ]);

        var chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: true,
                panY: true,
                wheelX: "panX",
                wheelY: "zoomXY"
            })
        );

        var xAxis = chart.xAxes.push(
            am5xy.ValueAxis.new(root, {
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
                xAxis: xAxis,
                yAxis: yAxis,
                valueXField: "boxes_shipped",
                valueYField: "amount",
                tooltip: am5.Tooltip.new(root, {
                    labelText: "Boxes: {valueX}\nRevenue: ${valueY}"
                })
            })
        );

        series.strokes.template.setAll({
            strokeOpacity: 0
        });

        series.bullets.push(function() {
            return am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, {
                    radius: 5,
                    fill: am5.color(0xD88FA8),
                    fillOpacity: 0.7,
                    stroke: am5.color(0xB97891)
                })
            });
        });

        series.data.setAll(data);

        chart.set("cursor", am5xy.XYCursor.new(root, {
            behavior: "zoomXY"
        }));

        series.appear(1000);
        chart.appear(1000, 100);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    loadScatterChart();
});
