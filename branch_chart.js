
function loadBranchChart() {
    fetch("/api/branches")
        .then(response => response.json())
        .then(data => {
            updateBranchChart(data);
        })
        .catch(error => console.error("Error:", error));
}

function updateBranchChart(data) {

    am5.ready(function() {

        var root = am5.Root.new("branchChart");

        root.setThemes([
            am5themes_Animated.new(root)
        ]);

        var chart = root.container.children.push(
            am5percent.PieChart.new(root, {
                innerRadius: am5.percent(55)
            })
        );

        var series = chart.series.push(
            am5percent.PieSeries.new(root, {
                valueField: "revenue",
                categoryField: "branch_name"
            })
        );

        series.data.setAll(data);

        series.slices.template.setAll({
            tooltipText: "{category}: ${value}"
        });

        series.appear(1000);
        chart.appear(1000, 100);

    });
}

document.addEventListener("DOMContentLoaded", function() {
    loadBranchChart();
});
