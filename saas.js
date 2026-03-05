// ==========================================
// Toast Notification System
// ==========================================
const toastContainer = document.getElementById('toastContainer');

function showToast(title, message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconClass = type === 'success' ? 'bx-check-circle' : 'bx-info-circle';

    toast.innerHTML = `
        <i class='bx ${iconClass}'></i>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}


// ==========================================
// Sidebar Logic (Mobile Toggle + Active States)
// ==========================================
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.getElementById('sidebar');
const closeSidebarBtn = document.querySelector('.close-sidebar-btn');
const menuLinks = document.querySelectorAll('.menu-link');

if (menuToggle && sidebar && closeSidebarBtn) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('show');
    });

    closeSidebarBtn.addEventListener('click', () => {
        sidebar.classList.remove('show');
    });
}

menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // Remove active class from all
        menuLinks.forEach(l => l.classList.remove('active'));
        // Add to clicked
        link.classList.add('active');

        // Find text content
        const linkText = link.querySelector('span:not(.badge)').innerText;
        showToast('Navigated', `Switched to ${linkText} view.`, 'info');

        // On mobile, close sidebar after click
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('show');
        }
    });
});


// ==========================================
// Notifications Dropdown Logic
// ==========================================
const notifBtn = document.getElementById('notifBtn');
const notifDropdown = document.getElementById('notifDropdown');
const indicator = document.querySelector('.indicator');

if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('show');
    });

    // Mark all as read logic
    const markReadBtn = notifDropdown.querySelector('.text-gradient');
    if (markReadBtn) {
        markReadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (indicator) indicator.style.display = 'none';
            notifDropdown.classList.remove('show');
            showToast('Success', 'All notifications marked as read.', 'success');
        });
    }

    // Individual notification click
    const notifItems = document.querySelectorAll('.notif-item');
    notifItems.forEach(item => {
        item.addEventListener('click', () => {
            // Fake routing
            showToast('Notification', 'Opening detailed view...', 'info');
            notifDropdown.classList.remove('show');
        });
    });

    document.addEventListener('click', (e) => {
        if (!notifDropdown.contains(e.target) && e.target !== notifBtn) {
            notifDropdown.classList.remove('show');
        }
    });
}


// ==========================================
// Export Button Logic (Simulated Action)
// ==========================================
const exportBtn = document.querySelector('.page-header .btn-primary');
if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        // Prevent multiple clicks
        if (exportBtn.classList.contains('loading')) return;

        // Save original HTML
        const originalHTML = exportBtn.innerHTML;
        exportBtn.classList.add('loading');

        // Simulate network request
        setTimeout(() => {
            exportBtn.classList.remove('loading');
            showToast('Success', 'Report has been exported successfully.', 'success');
        }, 1500);
    });
}


// ==========================================
// Table Filtering & "View All" Logic
// ==========================================
const searchInput = document.querySelector('.search-bar input');
const tbody = document.querySelector('.data-table tbody');
let tableRows = document.querySelectorAll('.data-table tbody tr');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();

        // Re-query rows in case we added new ones dynamically
        tableRows = document.querySelectorAll('.data-table tbody tr');

        tableRows.forEach(row => {
            const rowText = row.innerText.toLowerCase();
            if (rowText.includes(term)) {
                row.classList.remove('d-none');
            } else {
                row.classList.add('d-none');
            }
        });
    });
}

const viewAllBtn = document.querySelector('.table-header .btn-outline');
if (viewAllBtn && tbody) {
    viewAllBtn.addEventListener('click', () => {
        if (viewAllBtn.classList.contains('loading')) return;

        viewAllBtn.classList.add('loading');

        setTimeout(() => {
            viewAllBtn.classList.remove('loading');

            // Add dummy rows to fake loading more data
            const dummyHTML = `
                <tr>
                    <td>#TRX-9478</td>
                    <td>
                        <div class="customer-cell">
                            <div class="avatar-placeholder" style="background: linear-gradient(135deg, #00f0ff, #00ffaa);">CW</div>
                            <span>Chris Walker</span>
                        </div>
                    </td>
                    <td>Oct 20, 2026</td>
                    <td>$3,100.00</td>
                    <td><span class="status-badge success">Completed</span></td>
                </tr>
                <tr>
                    <td>#TRX-9477</td>
                    <td>
                        <div class="customer-cell">
                            <img src="assets/avatar1.png" alt="Avatar">
                            <span>Michael Brown</span>
                        </div>
                    </td>
                    <td>Oct 19, 2026</td>
                    <td>$550.00</td>
                    <td><span class="status-badge pending">Pending</span></td>
                </tr>
            `;
            // Append to table
            tbody.insertAdjacentHTML('beforeend', dummyHTML);

            showToast('Data Loaded', 'Displaying older transactions.', 'success');

            // Re-apply status badge listeners if we added them dynamically
            attachStatusBadgeListeners();
        }, 1000);
    });
}

function attachStatusBadgeListeners() {
    const badges = document.querySelectorAll('.status-badge');
    badges.forEach(badge => {
        // Only attach if not already attached
        if (!badge.hasAttribute('data-listen')) {
            badge.setAttribute('data-listen', 'true');
            badge.addEventListener('click', (e) => {
                e.stopPropagation();
                showToast('Filter Applied', `Filtered by status: ${badge.innerText}`, 'info');
            });
        }
    });
}
// Initial attachment
attachStatusBadgeListeners();


// ==========================================
// Chart.js & KPI Sync Logic
// ==========================================
Chart.defaults.color = '#a0a0ab';
Chart.defaults.font.family = "'Outfit', sans-serif";

// 1. Revenue Area Chart Setup
const revenueCtx = document.getElementById('revenueChart');
let revenueChartInstance = null;

if (revenueCtx) {
    const gradient = revenueCtx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 240, 255, 0.4)'); // Cyan default
    gradient.addColorStop(1, 'rgba(0, 240, 255, 0.0)');

    revenueChartInstance = new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Value',
                data: [1500, 2300, 1800, 3200, 2800, 4500, 3900],
                borderColor: '#00f0ff',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#060608',
                pointBorderColor: '#00f0ff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(10, 10, 13, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff', // Dynamic based on theme
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1, padding: 12, displayColors: false
                }
            },
            scales: {
                x: { grid: { display: false, drawBorder: false } },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    ticks: {
                        callback: function (value) { return '$' + value; }
                    }
                }
            }
        }
    });
}

// 2. Traffic Sources Doughnut Chart
const trafficCtx = document.getElementById('trafficChart');
if (trafficCtx) {
    new Chart(trafficCtx, {
        type: 'doughnut',
        data: {
            labels: ['Direct', 'Social', 'Referral', 'Organic'],
            datasets: [{
                data: [35, 25, 20, 20],
                backgroundColor: ['#00f0ff', '#8a2be2', '#ff0080', '#00ffaa'],
                borderWidth: 0, hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true, pointStyle: 'circle' } },
                tooltip: { backgroundColor: 'rgba(10, 10, 13, 0.9)', titleColor: '#fff', bodyColor: '#fff', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, padding: 12 }
            }
        }
    });
}

// KPI Card Click logic -> Sync with Chart
const kpiCards = document.querySelectorAll('.kpi-card');
const chartHeaderTitle = document.querySelector('.chart-header h3');

let currentActiveThemeIndex = 0;
let currentDropdownMultiplier = 1;

// Dummy data sets for each KPI to swap into the chart
const chartDataThemes = [
    { name: 'Revenue Overview', color: '#00f0ff', colorBase: 'rgba(0, 240, 255', data: [1500, 2300, 1800, 3200, 2800, 4500, 3900] },
    { name: 'Active Users Growth', color: '#8a2be2', colorBase: 'rgba(138, 43, 226', data: [1100, 1150, 1200, 1250, 1300, 1350, 1432] },
    { name: 'Conversion Rate Trend', color: '#00ffaa', colorBase: 'rgba(0, 255, 170', data: [81.5, 82.0, 83.1, 82.8, 83.5, 84.0, 84.2] },
    { name: 'Session Time Progression', color: '#ff0080', colorBase: 'rgba(255, 0, 128', data: [120, 135, 130, 145, 150, 160, 165] }
];

kpiCards.forEach((card, index) => {
    // Make first one active initially
    if (index === 0) card.classList.add('active');

    card.addEventListener('click', () => {
        kpiCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        currentActiveThemeIndex = index;

        // Update chart title
        const theme = chartDataThemes[currentActiveThemeIndex];
        chartHeaderTitle.innerText = theme.name;

        // Add toast feedback
        showToast('Chart Updated', `Now viewing ${theme.name}`, 'info');

        // Update chart instance dynamically
        if (revenueChartInstance) {
            const ctx = document.getElementById('revenueChart').getContext('2d');
            const newGradient = ctx.createLinearGradient(0, 0, 0, 400);
            newGradient.addColorStop(0, `${theme.colorBase}, 0.4)`);
            newGradient.addColorStop(1, `${theme.colorBase}, 0.0)`);

            // Apply new colors and data
            const baseData = theme.data;
            const newData = baseData.map(val => val * currentDropdownMultiplier + (Math.floor(Math.random() * 500 * (currentDropdownMultiplier === 1 ? 0 : 1))));
            revenueChartInstance.data.datasets[0].data = newData;

            revenueChartInstance.data.datasets[0].borderColor = theme.color;
            revenueChartInstance.data.datasets[0].pointBorderColor = theme.color;
            revenueChartInstance.data.datasets[0].backgroundColor = newGradient;

            // Adjust y-axis formatting callback based on what we are showing
            revenueChartInstance.options.scales.y.ticks.callback = function (value) {
                if (index === 0) return '$' + value;
                if (index === 2) return value + '%';
                if (index === 3) return value + 's';
                return value;
            };

            revenueChartInstance.options.plugins.tooltip.callbacks.label = function (context) {
                if (index === 0) return '$' + context.parsed.y;
                if (index === 2) return context.parsed.y + '%';
                if (index === 3) return context.parsed.y + 's';
                return context.parsed.y;
            };

            revenueChartInstance.options.plugins.tooltip.bodyColor = theme.color;

            revenueChartInstance.update();
        }
    });
});

// Dropdown time select (Last 7 days, This month, etc)
const chartSelect = document.querySelector('.glass-select');
if (chartSelect && revenueChartInstance) {
    chartSelect.addEventListener('change', (e) => {
        showToast('Timeline Changed', `Chart filtered to: ${e.target.value}`, 'success');

        currentDropdownMultiplier = e.target.value === 'This Month' ? 4 : (e.target.value === 'This Year' ? 24 : 1);

        const activeTheme = chartDataThemes[currentActiveThemeIndex];
        const baseData = activeTheme.data;

        const newData = baseData.map(val => val * currentDropdownMultiplier + (Math.floor(Math.random() * 500 * (currentDropdownMultiplier === 1 ? 0 : 1))));
        const newLabels = e.target.value === 'Last 7 Days'
            ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            : (e.target.value === 'This Month' ? ['Week 1', 'Week 2', 'Week 3', 'Week 4'] : ['Q1', 'Q2', 'Q3', 'Q4']);

        revenueChartInstance.data.labels = newLabels;
        revenueChartInstance.data.datasets[0].data = newData;
        revenueChartInstance.update();
    });
}
