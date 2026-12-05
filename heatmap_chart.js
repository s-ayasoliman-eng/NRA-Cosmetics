
function loadHeatmapChart() {
    fetch("/api/branch-products")
        .then(res => res.json())
        .then(data => createHeatmap(data))
        .catch(err => console.error(err));
}

function createHeatmap(data) {
    am5.ready(function() {
        var root = am5.Root.new("heatmapChart");
        root.setThemes([am5themes_Animated.new(root)]);

        //top 5
        var totals = {};
        data.forEach(d => totals[d.product_name] =
            (totals[d.product_name] || 0) + Number(d.revenue));

        var top = Object.entries(totals)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5).map(d => d[0]);

        var chartData = data.filter(d => top.includes(d.product_name))
            .map(d => ({product: d.product_name, branch: d.branch_name,
                        revenue: Number(d.revenue)}));

        var min = Math.min(...chartData.map(d => d.revenue));
        var max = Math.max(...chartData.map(d => d.revenue));

        var layout = root.container.children.push(
            am5.Container.new(root, {
                width: am5.percent(100), height: am5.percent(100),
                layout: root.horizontalLayout
            })
        );

        var chart = layout.children.push(am5xy.XYChart.new(root, {
            width: am5.percent(85), height: am5.percent(100)
        }));

        var yAxis = chart.yAxes.push(am5xy.CategoryAxis.new(root, {
            categoryField: "product",
            renderer: am5xy.AxisRendererY.new(root, {inversed: true})
        }));
        yAxis.data.setAll(top.map(product => ({product})));

        var branches = [...new Set(data.map(d => d.branch_name))];
        var xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
            categoryField: "branch",
            renderer: am5xy.AxisRendererX.new(root, {})
        }));
        xAxis.data.setAll(branches.map(branch => ({branch})));

        var series = chart.series.push(am5xy.ColumnSeries.new(root, {
            xAxis, yAxis, categoryXField: "branch",
            categoryYField: "product", valueXField: "revenue"
        }));

        series.columns.template.setAll({
            width: am5.percent(90), height: am5.percent(85),
            stroke: am5.color(0xFFFFFF), strokeWidth: 2,
            tooltipText: "{categoryY}\n{categoryX}\nRevenue: ${valueX}"
        });

        series.columns.template.adapters.add("fill", (fill, target) => {
            var value = target.dataItem?.get("valueX");
            var ratio = (value - min) / (max - min || 1);
            var light = [243, 227, 233], dark = [89, 59, 75];
            var rgb = light.map((c, i) => Math.round(c + (dark[i] - c) * ratio));
            return am5.color((rgb[0] << 16) | (rgb[1] << 8) | rgb[2]);
        });

        series.data.setAll(chartData);

        var legend = layout.children.push(am5.HeatLegend.new(root, {
            orientation: "vertical", height: am5.percent(70),
            startColor: am5.color(0xF3E3E9),
            endColor: am5.color(0x593B4B),
            startValue: min, endValue: max
        }));

        legend.startLabel.set("text", "Low");
        legend.endLabel.set("text", "High");
    });
}

document.addEventListener("DOMContentLoaded", loadHeatmapChart);
