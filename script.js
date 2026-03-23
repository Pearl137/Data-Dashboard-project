let barChart, pieChart;

const dataSets = {
    2024: [120, 190, 300, 250, 220],
    2025: [200, 150, 280, 300, 270]
};

function createCharts(data) {
    const barCtx = document.getElementById('barChart');
    const pieCtx = document.getElementById('pieChart');

    if (barChart) barChart.destroy();
    if (pieChart) pieChart.destroy();

    barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
            datasets: [{
                label: 'Sales',
                data: data,
                backgroundColor: 'blue'
            }]
        },
        options: {
            animation: {
                duration: 1000
            }
        }
    });

    pieChart = new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['Product A', 'Product B', 'Product C'],
            datasets: [{
                data: [30, 50, 20],
                backgroundColor: ['red', 'green', 'orange']
            }]
        }
    });
}

function updateChart() {
    const year = document.getElementById('yearSelect').value;
    createCharts(dataSets[year]);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
}

// Load default charts
createCharts(dataSets["2024"]);