# O-RAN RIC Unified Dashboard

**Version**: 2.0.0
**Release Date**: 2025-11-21
**License**: Apache-2.0

## 🌟 Overview

The O-RAN RIC Unified Dashboard is a comprehensive, microservices-based frontend platform for managing and monitoring O-RAN RIC deployments. Built with Material Design principles, it provides an intuitive, scalable, and modern interface for RIC operations.

### Key Features

- ✨ **Unified Control Center**: Single entry point for all RIC management tasks
- 📊 **Real-time Monitoring**: Integrated Grafana dashboards and live metrics
- 🔧 **xApp Management**: View, monitor, and restart xApps with ease
- 📡 **Beam KPI Analysis**: Specialized interface for 5G NR beamforming KPIs
- 📝 **Logs Viewer**: Real-time pod logs from ricplt and ricxapp namespaces
- 🎨 **Material Design**: Consistent, beautiful UI based on Material Design 3
- 🚀 **Microservices Architecture**: Independent, scalable components
- 🔒 **Secure**: RBAC-enabled, non-root containers, security best practices

## 📸 Screenshots

```
┌────────────────────────────────────────────────────────────┐
│  O-RAN RIC Unified Dashboard v2.0                          │
├────────────────────────────────────────────────────────────┤
│  ┌──────────┬──────────┬──────────┬──────────┐           │
│  │Platform  │  xApps   │Services  │ Uptime   │           │
│  │   12     │    5     │   20     │  30m     │           │
│  └──────────┴──────────┴──────────┴──────────┘           │
│                                                            │
│  Platform Components Status                                │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ Name                 │ Status  │ Restarts │ Age      │ │
│  ├──────────────────────┼─────────┼──────────┼──────────┤ │
│  │ kpimon-xxx           │ Running │    0     │  2d      │ │
│  │ e2-simulator-xxx     │ Running │    0     │  2d      │ │
│  └──────────────────────┴─────────┴──────────┴──────────┘ │
└────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker 20+
- Kubernetes 1.24+
- kubectl configured
- Python 3.11+ (for local development)

### Option 1: Kubernetes Deployment (Production)

```bash
# Deploy all components
kubectl apply -f deploy/kubernetes/

# Access main dashboard
open http://<node-ip>:30500

# Access beam query UI
open http://<node-ip>:30888
```

### Option 2: Docker Compose (Development)

```bash
# Start all services
docker-compose -f deploy/docker-compose.yml up -d

# Access services
open http://localhost:5000   # Main Dashboard
open http://localhost:8888   # Beam Query UI

# View logs
docker-compose -f deploy/docker-compose.yml logs -f
```

### Option 3: Local Development

```bash
# Use convenience script
./scripts/run-dev.sh

# Or manually
cd packages/main-dashboard
pip install -r requirements.txt
python3 api_server.py  # Port 5000

cd packages/beam-query-ui
pip install -r requirements.txt
python3 server.py 8888
```

## 📦 Repository Structure

```
oran-ric-ui/
├── packages/
│   ├── main-dashboard/        # Main control center
│   │   ├── api_server.py      # Flask API server
│   │   ├── index.html         # Dashboard UI
│   │   ├── app.js             # Frontend logic
│   │   ├── Dockerfile
│   │   └── README.md
│   │
│   ├── beam-query-ui/         # Beam KPI query interface
│   │   ├── wsgi_app.py        # WSGI application
│   │   ├── index.html         # Query UI
│   │   ├── app.js             # Frontend logic
│   │   ├── Dockerfile
│   │   └── README.md
│   │
│   └── shared-components/     # Shared UI library
│       ├── styles/            # Material Design styles
│       │   ├── material-design.css
│       │   ├── oran-theme.css
│       │   └── index.css
│       ├── components/        # Reusable components
│       │   ├── StatusBadge.js
│       │   └── StatCard.js
│       └── README.md
│
├── deploy/
│   ├── kubernetes/            # K8s manifests
│   │   ├── main-dashboard.yaml
│   │   ├── beam-query-ui.yaml
│   │   └── ingress.yaml
│   └── docker-compose.yml     # Local development
│
├── docs/
│   ├── ARCHITECTURE.md        # Architecture overview
│   ├── DEVELOPMENT.md         # Development guide
│   └── DEPLOYMENT.md          # Deployment guide
│
├── scripts/
│   ├── build-all.sh           # Build all Docker images
│   ├── deploy-local.sh        # Deploy locally
│   └── run-dev.sh             # Run in dev mode
│
└── README.md                  # This file
```

## 🏗️ Architecture

### Microservices Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    User Browser                              │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ↓
         ┌──────────────────────────────┐
         │  Kubernetes Ingress/LB       │
         └──────────┬─────────┬─────────┘
                    │         │
         ┌──────────┘         └──────────┐
         │                               │
         ↓                               ↓
┌─────────────────┐           ┌──────────────────┐
│ Main Dashboard  │           │ Beam Query UI    │
│   (Port 5000)   │           │   (Port 8888)    │
│                 │           │                  │
│ - Overview      │           │ - Beam KPI       │
│ - xApp Mgmt     │           │ - Signal Quality │
│ - Logs          │           │ - Real-time Data │
│ - Monitoring    │           │                  │
└─────────────────┘           └──────────────────┘
         │                               │
         └───────────┬───────────────────┘
                     │
                     ↓
         ┌───────────────────────┐
         │ Shared Components     │
         │ - Material Design     │
         │ - O-RAN Theme         │
         │ - Reusable Components │
         └───────────────────────┘
```

### Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Python 3.11, Flask, Gunicorn
- **UI Framework**: Bootstrap 5, Material Icons
- **Container**: Docker
- **Orchestration**: Kubernetes
- **API**: RESTful JSON APIs

## 🎨 Design System

### Material Design 3

- Complete color palette (Primary: Deep Purple, Secondary: Amber)
- Typography scale
- Shape system
- Elevation/shadows
- Dark theme support

### O-RAN Brand

- Consistent status colors (Running, Pending, Error)
- Signal quality indicators (Excellent, Good, Fair, Poor)
- Brand-specific theming

## 📚 Documentation

- [Architecture](docs/ARCHITECTURE.md) - System architecture and design
- [Development Guide](docs/DEVELOPMENT.md) - Development workflows and guidelines
- [Deployment Guide](docs/DEPLOYMENT.md) - Deployment instructions and operations

### Component Documentation

- [Main Dashboard](packages/main-dashboard/README.md)
- [Beam Query UI](packages/beam-query-ui/README.md)
- [Shared Components](packages/shared-components/README.md)

## 🔧 Development

### Build Docker Images

```bash
./scripts/build-all.sh
```

### Run Development Server

```bash
./scripts/run-dev.sh
```

### Deploy Locally

```bash
./scripts/deploy-local.sh
```

### Code Style

- Python: PEP 8, type hints, docstrings
- JavaScript: ES6+, JSDoc, 4-space indentation
- CSS: BEM naming, CSS variables

## 🧪 Testing

```bash
# Unit tests (future)
pytest packages/main-dashboard/tests/
npm test

# Integration tests
./scripts/test-integration.sh

# Manual testing
open http://localhost:5000
```

## 📊 Monitoring & Operations

### Health Checks

```bash
# Main Dashboard
curl http://localhost:5000/health

# Beam Query UI
curl http://localhost:8888/
```

### Logs

```bash
# Kubernetes
kubectl logs -f deployment/main-dashboard -n ricxapp

# Docker Compose
docker-compose logs -f
```

### Metrics

- Prometheus metrics exposed
- Grafana dashboards included
- Resource usage monitoring

## 🔒 Security

- RBAC for Kubernetes API access
- Non-root containers (UID 1000)
- Read-only kubectl config
- CORS policies configured
- Security scanning in CI/CD

## 🚦 Roadmap

### v2.1 (Q1 2025)

- [ ] WebSocket support for real-time updates
- [ ] Enhanced error handling
- [ ] User preferences storage
- [ ] Advanced filtering

### v2.5 (Q2 2025)

- [ ] GraphQL API support
- [ ] Advanced analytics
- [ ] Multi-cluster support
- [ ] RBAC UI

### v3.0 (Q3 2025)

- [ ] AI-powered anomaly detection
- [ ] Predictive analytics
- [ ] Multi-tenancy
- [ ] Custom dashboard builder

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [DEVELOPMENT.md](docs/DEVELOPMENT.md) for detailed guidelines.

## 📝 Changelog

### v2.0.0 (2025-11-21)

- ✨ Initial unified dashboard release
- ✨ Material Design 3 implementation
- ✨ Microservices architecture
- ✨ Main dashboard with platform overview
- ✨ Beam Query UI integration
- ✨ Shared components library
- ✨ Comprehensive documentation
- ✨ Deployment automation

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Tsai Hsiu-Chi (thc1006)** - Initial work and architecture

## 🙏 Acknowledgments

- O-RAN Software Community
- Material Design team at Google
- Kubernetes community
- Bootstrap team

## 📞 Support

For questions, issues, or contributions:

- Create a [GitHub Issue](https://github.com/your-org/oran-ric-ui/issues)
- Contact: thc1006

---

**Made with ❤️ for the O-RAN community**
