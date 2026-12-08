document.addEventListener("DOMContentLoaded", function () {
  if (typeof Chart === "undefined") return;
  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.color = "#8b8ba1";
  Chart.defaults.plugins.legend.display = false;
  Chart.defaults.plugins.tooltip.backgroundColor = "#211b39";
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 10;

  var revenueCanvas = document.getElementById("revenueChart");
  if (revenueCanvas && window.marketMateDashboard) {
    var context = revenueCanvas.getContext("2d");
    var gradient = context.createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0, "rgba(132, 89, 222, .23)");
    gradient.addColorStop(1, "rgba(132, 89, 222, 0)");
    new Chart(context, {
      type: "line",
      data: {
        labels: window.marketMateDashboard.labels,
        datasets: [{
          label: window.marketMateDashboard.demo ? "Illustrative demo revenue" : "Recorded revenue",
          data: window.marketMateDashboard.values,
          borderColor: "#8054d8",
          backgroundColor: gradient,
          fill: true,
          tension: .38,
          borderWidth: 3,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointBackgroundColor: "#fff",
          pointBorderColor: "#8054d8",
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: "index" },
        plugins: {
          tooltip: { callbacks: { label: function (item) { return " $" + Number(item.raw).toLocaleString(); } } }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: "#f0edf5", drawTicks: false },
            border: { display: false },
            ticks: { padding: 10, callback: function (value) { return "$" + value; } }
          }
        }
      }
    });
  }

  var productCanvas = document.getElementById("productChart");
  if (productCanvas && window.marketMateSales) {
    new Chart(productCanvas, {
      type: "bar",
      data: {
        labels: window.marketMateSales.labels,
        datasets: [{
          label: "Recorded revenue",
          data: window.marketMateSales.values,
          backgroundColor: ["#8054d8", "#a886e7", "#c5b0ef", "#dfd4f4", "#9d8bd4"],
          borderRadius: 7,
          maxBarThickness: 44
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: function (item) { return " $" + Number(item.raw).toFixed(2); } } } },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: { beginAtZero: true, grid: { color: "#f0edf5" }, border: { display: false }, ticks: { callback: function (value) { return "$" + value; } } }
        }
      }
    });
  }

  var categoryCanvas = document.getElementById("categoryChart");
  if (categoryCanvas && window.marketMateCategories && window.marketMateCategories.labels.length) {
    new Chart(categoryCanvas, {
      type: "doughnut",
      data: {
        labels: window.marketMateCategories.labels,
        datasets: [{
          data: window.marketMateCategories.values,
          backgroundColor: ["#8054d8", "#a886e7", "#c5b0ef", "#dfd4f4", "#79b79a", "#f0bb83"],
          borderColor: "#fff",
          borderWidth: 3,
          hoverOffset: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "67%",
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { usePointStyle: true, pointStyle: "circle", boxWidth: 7, padding: 14, font: { size: 9 } }
          },
          tooltip: { callbacks: { label: function (item) { return " $" + Number(item.raw).toFixed(2); } } }
        }
      }
    });
  }
});
