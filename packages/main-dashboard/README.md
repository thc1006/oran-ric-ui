# O-RAN RIC Main Dashboard

**Version**: 2.0.0
**Component**: @oran-ric-ui/main-dashboard
**Type**: Unified Control Center

## Overview

The Main Dashboard is the unified control center for O-RAN RIC platform management. It provides a comprehensive view of platform status, xApps management, monitoring integration, and logs viewing.

## Features

### 🎯 Core Capabilities

- **Platform Overview**: Real-time status of RIC platform components
- **xApp Management**: View, monitor, and restart xApps
- **Monitoring Integration**: Embedded Grafana dashboard
- **Beam KPI Query**: Integrated beam-query-ui microservice
- **Logs Viewer**: Real-time pod logs from ricplt and ricxapp namespaces
- **Platform Info**: Namespaces and Helm releases overview

### 🎨 UI/UX Features

- Material Design UI with consistent styling
- Responsive layout (mobile, tablet, desktop)
- Auto-refresh (configurable interval)
- Tab-based navigation
- Real-time status updates

## Quick Start

### Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run development server
python3 api_server.py

# Access dashboard
open http://localhost:5000
```

### Docker Deployment

```bash
# Build image
docker build -t oran-ric-ui/main-dashboard:2.0.0 .

# Run container
docker run -p 5000:5000 \
  -v ~/.kube/config:/home/dashboard/.kube/config:ro \
  oran-ric-ui/main-dashboard:2.0.0

# Access dashboard
open http://localhost:5000
```

### Kubernetes Deployment

```bash
# Apply deployment
kubectl apply -f ../../deploy/kubernetes/main-dashboard.yaml

# Port forward
kubectl port-forward -n ricxapp service/main-dashboard 5000:5000

# Access dashboard
open http://localhost:5000
```

## Configuration

### Environment Variables

```bash
# API Server Port
PORT=5000

# Grafana URL (for monitoring tab)
GRAFANA_URL=http://localhost:32000

# Beam Query UI URL (for beam-kpi tab)
BEAM_QUERY_URL=http://localhost:30888

# Auto-refresh interval (milliseconds)
AUTO_REFRESH_INTERVAL=30000
```

### JavaScript Configuration

Edit `app.js` CONFIG object:

```javascript
const CONFIG = {
    API_BASE_URL: window.location.origin,
    GRAFANA_URL: 'http://localhost:32000',
    BEAM_QUERY_URL: 'http://localhost:30888',
    AUTO_REFRESH_INTERVAL: 30000
};
```

## API Endpoints

### Platform Management

- `GET /api/platform/status` - Platform overview status
- `GET /api/platform/info` - Platform detailed information

### xApp Management

- `GET /api/xapps` - List all xApps
- `POST /api/xapps/<name>/restart` - Restart an xApp

### Logs

- `GET /api/pods?namespace=<ns>` - List pods in namespace
- `GET /api/logs?namespace=<ns>&pod=<pod>` - Get pod logs

### Health Check

- `GET /health` - Health check endpoint

## Architecture

```
main-dashboard/
├── api_server.py       # Flask API server
├── index.html          # Dashboard UI
├── app.js              # Frontend logic
├── Dockerfile          # Container image
├── requirements.txt    # Python dependencies
├── package.json        # Package metadata
└── README.md           # This file
```

## Integration Points

### Grafana Monitoring

The monitoring tab embeds Grafana via iframe:

```javascript
// Load Grafana dashboard
iframe.src = CONFIG.GRAFANA_URL;
```

Configure `GRAFANA_URL` to point to your Grafana instance.

### Beam Query UI

The Beam KPI tab integrates the beam-query-ui microservice:

```javascript
// Load Beam Query UI
iframe.src = CONFIG.BEAM_QUERY_URL;
```

This demonstrates the microservice integration pattern.

## Development

### Adding New Tabs

1. Add navigation link in `index.html`:

```html
<li class="nav-item">
    <a class="nav-link" data-tab="my-tab">
        <span class="material-icons">icon_name</span>
        <span>My Tab</span>
    </a>
</li>
```

2. Add tab content:

```html
<div id="my-tab" class="tab-content">
    <!-- Your content here -->
</div>
```

3. Add loader in `app.js`:

```javascript
function loadMyTab() {
    // Load data for your tab
}

// Add to switchTab() switch statement
case 'my-tab':
    loadMyTab();
    break;
```

### Adding New APIs

Add endpoint in `api_server.py`:

```python
@app.route('/api/my-endpoint')
def my_endpoint():
    """My custom endpoint"""
    return jsonify({'data': 'value'})
```

## Testing

```bash
# Run tests
pytest tests/

# Run with coverage
pytest --cov=. tests/

# Lint code
flake8 api_server.py
```

## Deployment Considerations

### RBAC Permissions

The dashboard requires kubectl access. Ensure proper RBAC:

```yaml
apiVersion: v1
kind: ServiceAccount
metadata:
  name: main-dashboard
  namespace: ricxapp
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: dashboard-reader
rules:
- apiGroups: [""]
  resources: ["pods", "services", "namespaces"]
  verbs: ["get", "list"]
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list"]
```

### Security

- Run as non-root user (UID 1000)
- Read-only kubectl config mount
- CORS configured for same-origin
- No sensitive data in logs

### Performance

- Gunicorn with 4 workers
- Auto-refresh every 30s (configurable)
- Lazy iframe loading
- Kubernetes API call optimization

## Troubleshooting

### Cannot connect to kubectl

```bash
# Check kubectl config
kubectl config view

# Test access
kubectl get pods -n ricxapp
```

### Dashboard not loading

```bash
# Check logs
docker logs <container-id>

# Check health endpoint
curl http://localhost:5000/health
```

### Auto-refresh not working

Check browser console for errors:
```javascript
// Disable auto-refresh
AUTO_REFRESH_INTERVAL: 0
```

## Related Components

- `beam-query-ui`: Beam KPI query microservice
- `shared-components`: Shared UI components library
- Grafana: Monitoring and visualization

## Changelog

### v2.0.0 (2025-11-21)

- ✨ Complete redesign with unified dashboard concept
- ✨ Material Design UI
- ✨ Integrated beam-query-ui microservice
- ✨ Auto-refresh capability
- ✨ Improved xApp management
- ✨ Enhanced logs viewer
- 🔧 Docker optimization
- 📚 Comprehensive documentation

## License

Apache-2.0

## Author

Tsai Hsiu-Chi (thc1006)
