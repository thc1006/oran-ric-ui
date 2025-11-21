/**
 * O-RAN RIC Main Dashboard - JavaScript Application
 * Version: 2.0.0
 * Unified dashboard for O-RAN RIC platform management
 */

const CONFIG = {
    API_BASE_URL: window.location.origin,
    GRAFANA_URL: 'http://localhost:32000',  // Configure based on deployment
    BEAM_QUERY_URL: 'http://localhost:30888',  // beam-query-ui service
    AUTO_REFRESH_INTERVAL: 30000  // 30 seconds
};

// Tab Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');
        switchTab(targetTab);
    });
});

function switchTab(tabName) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Activate selected tab
    const activeLink = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(tabName);

    if (activeLink && activeContent) {
        activeLink.classList.add('active');
        activeContent.classList.add('active');

        // Update breadcrumb
        document.getElementById('breadcrumb-current').textContent =
            activeLink.querySelector('span:last-child').textContent;
        document.getElementById('page-title').textContent =
            activeLink.querySelector('span:last-child').textContent;

        // Load tab-specific data
        switch(tabName) {
            case 'overview':
                loadOverview();
                break;
            case 'monitoring':
                loadMonitoring();
                break;
            case 'beam-kpi':
                loadBeamKPI();
                break;
            case 'xapps':
                loadXapps();
                break;
            case 'logs':
                loadLogsPods();
                break;
            case 'platform':
                loadPlatformInfo();
                break;
        }
    }
}

// Overview Tab
async function loadOverview() {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/api/platform/status`);
        const data = await response.json();

        // Update stats
        document.getElementById('stat-platform-pods').textContent = data.platformPods || 0;
        document.getElementById('stat-xapps').textContent = data.xappPods || 0;
        document.getElementById('stat-services').textContent = data.services || 0;
        document.getElementById('stat-uptime').textContent = data.uptime || '--';

        // Update components table
        displayComponents(data.components || []);
    } catch (error) {
        console.error('Error loading overview:', error);
        document.getElementById('components-list').innerHTML =
            '<div class="alert alert-danger">Failed to load platform status</div>';
    }
}

function displayComponents(components) {
    const container = document.getElementById('components-list');

    if (components.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No components found</p>';
        return;
    }

    let html = `
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Namespace</th>
                    <th>Status</th>
                    <th>Restarts</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
    `;

    components.forEach(comp => {
        const statusClass = comp.status === 'Running' ? 'status-running' :
                           comp.status === 'Pending' ? 'status-pending' : 'status-error';

        html += `
            <tr>
                <td><strong>${comp.name}</strong></td>
                <td><span class="badge bg-secondary">${comp.namespace}</span></td>
                <td><span class="status-badge ${statusClass}">${comp.status}</span></td>
                <td>${comp.restarts}</td>
                <td>${formatAge(comp.age)}</td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

function formatAge(timestamp) {
    if (!timestamp || timestamp === '--') return '--';
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return `${diff}s`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
}

function refreshOverview() {
    loadOverview();
}

// Monitoring Tab
function loadMonitoring() {
    const iframe = document.getElementById('grafana-frame');
    if (iframe.src === 'about:blank') {
        iframe.src = CONFIG.GRAFANA_URL;
    }
}

// Beam KPI Tab
function loadBeamKPI() {
    const iframe = document.getElementById('beam-query-frame');
    if (iframe.src === 'about:blank') {
        iframe.src = CONFIG.BEAM_QUERY_URL;
    }
}

// xApps Tab
async function loadXapps() {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/api/xapps`);
        const xapps = await response.json();

        displayXapps(xapps);
    } catch (error) {
        console.error('Error loading xApps:', error);
        document.getElementById('xapps-list').innerHTML =
            '<div class="alert alert-danger">Failed to load xApps</div>';
    }
}

function displayXapps(xapps) {
    const container = document.getElementById('xapps-list');

    if (xapps.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No xApps deployed</p>';
        return;
    }

    let html = `
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Image</th>
                    <th>Restarts</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    xapps.forEach(xapp => {
        const statusClass = xapp.status === 'Running' ? 'status-running' :
                           xapp.status === 'Pending' ? 'status-pending' : 'status-error';

        html += `
            <tr>
                <td><strong>${xapp.name}</strong></td>
                <td><span class="status-badge ${statusClass}">${xapp.status}</span></td>
                <td><code style="font-size: 11px;">${xapp.image}</code></td>
                <td>${xapp.restarts}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="restartXapp('${xapp.name}')">
                        <span class="material-icons" style="font-size: 14px;">restart_alt</span>
                        Restart
                    </button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

async function restartXapp(name) {
    if (!confirm(`Are you sure you want to restart ${name}?`)) {
        return;
    }

    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/api/xapps/${name}/restart`, {
            method: 'POST'
        });

        const result = await response.json();

        if (response.ok) {
            alert(`${name} restart initiated successfully`);
            setTimeout(() => loadXapps(), 2000);
        } else {
            alert(`Failed to restart ${name}: ${result.error}`);
        }
    } catch (error) {
        console.error('Error restarting xApp:', error);
        alert(`Failed to restart ${name}`);
    }
}

function refreshXapps() {
    loadXapps();
}

// Logs Tab
async function loadLogsPods() {
    const namespace = document.getElementById('log-namespace').value;

    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/api/pods?namespace=${namespace}`);
        const pods = await response.json();

        const select = document.getElementById('log-pod');
        select.innerHTML = '<option value="">Select Pod...</option>';

        pods.forEach(pod => {
            const option = document.createElement('option');
            option.value = pod.name;
            option.textContent = pod.name;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading pods:', error);
    }
}

async function viewLogs() {
    const namespace = document.getElementById('log-namespace').value;
    const pod = document.getElementById('log-pod').value;

    if (!pod) {
        alert('Please select a pod');
        return;
    }

    const container = document.getElementById('logs-content');
    container.textContent = 'Loading logs...';

    try {
        const response = await fetch(
            `${CONFIG.API_BASE_URL}/api/logs?namespace=${namespace}&pod=${pod}`
        );
        const logs = await response.text();

        container.textContent = logs || 'No logs available';
    } catch (error) {
        console.error('Error loading logs:', error);
        container.textContent = 'Failed to load logs';
    }
}

document.getElementById('log-namespace').addEventListener('change', loadLogsPods);

// Platform Tab
async function loadPlatformInfo() {
    try {
        const response = await fetch(`${CONFIG.API_BASE_URL}/api/platform/info`);
        const data = await response.json();

        displayNamespaces(data.namespaces || []);
        displayHelmReleases(data.releases || []);
    } catch (error) {
        console.error('Error loading platform info:', error);
    }
}

function displayNamespaces(namespaces) {
    const container = document.getElementById('namespaces-list');

    if (namespaces.length === 0) {
        container.innerHTML = '<p class="text-muted">No namespaces found</p>';
        return;
    }

    let html = '<ul class="list-group">';

    namespaces.forEach(ns => {
        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <strong>${ns.name}</strong>
                <span class="badge bg-primary rounded-pill">${ns.podCount} pods</span>
            </li>
        `;
    });

    html += '</ul>';
    container.innerHTML = html;
}

function displayHelmReleases(releases) {
    const container = document.getElementById('helm-releases');

    if (releases.length === 0) {
        container.innerHTML = '<p class="text-muted">No Helm releases found</p>';
        return;
    }

    let html = '<ul class="list-group">';

    releases.forEach(rel => {
        const statusClass = rel.status === 'deployed' ? 'success' : 'warning';
        html += `
            <li class="list-group-item">
                <div class="d-flex justify-content-between align-items-center">
                    <strong>${rel.name}</strong>
                    <span class="badge bg-${statusClass}">${rel.status}</span>
                </div>
                <small class="text-muted">${rel.chart}</small>
            </li>
        `;
    });

    html += '</ul>';
    container.innerHTML = html;
}

// Auto-refresh
let autoRefreshTimer = null;

function startAutoRefresh() {
    if (autoRefreshTimer) {
        clearInterval(autoRefreshTimer);
    }

    autoRefreshTimer = setInterval(() => {
        const activeTab = document.querySelector('.tab-content.active');
        if (activeTab) {
            const tabId = activeTab.id;
            if (tabId === 'overview') {
                loadOverview();
            } else if (tabId === 'xapps') {
                loadXapps();
            }
        }
    }, CONFIG.AUTO_REFRESH_INTERVAL);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadOverview();
    startAutoRefresh();

    console.log('O-RAN RIC Unified Dashboard v2.0.0 initialized');
});
