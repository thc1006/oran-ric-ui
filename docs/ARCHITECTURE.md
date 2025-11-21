# O-RAN RIC Unified Dashboard - Architecture

**Version**: 2.0.0
**Date**: 2025-11-21

## Executive Summary

The O-RAN RIC Unified Dashboard is a microservices-based frontend platform providing comprehensive management and monitoring capabilities for O-RAN RIC deployment. It follows Material Design principles and adopts a modern, scalable architecture.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    User Browser                              │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTPS
                        ↓
┌─────────────────────────────────────────────────────────────┐
│              Kubernetes Ingress / Load Balancer              │
│  Routes:                                                     │
│  - /           → main-dashboard:5000                        │
│  - /beam-query → beam-query-ui:8888                         │
└───────────────────────┬─────────────────────────────────────┘
                        │
                ┌───────┴───────┐
                │               │
                ↓               ↓
┌───────────────────────┐  ┌────────────────────────┐
│   Main Dashboard      │  │  Beam Query UI         │
│   (Port 5000)         │  │  (Port 8888)           │
│                       │  │                        │
│  - Platform Overview  │  │  - Beam KPI Query      │
│  - xApp Management    │  │  - Signal Quality      │
│  - Logs Viewer        │  │  - Real-time Metrics   │
│  - Grafana Integration│  │                        │
└───────┬───────────────┘  └────────┬───────────────┘
        │                           │
        │                           │
        └─────────┬─────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│            Shared Components Library                         │
│  - Material Design System                                    │
│  - O-RAN Theme                                               │
│  - Reusable Components (StatusBadge, StatCard, etc.)        │
└─────────────────────────────────────────────────────────────┘
        │
        ↓
┌─────────────────────────────────────────────────────────────┐
│              Backend Services                                │
│  - Kubernetes API                                            │
│  - KPIMON xApp (Beam KPI API)                               │
│  - Grafana (Monitoring)                                      │
│  - Redis (KPI Storage)                                       │
└─────────────────────────────────────────────────────────────┘
```

## Key Design Principles

### 1. Microservices Architecture

Each UI component is deployed as an independent microservice:

- **main-dashboard**: Central hub for platform management
- **beam-query-ui**: Specialized interface for beam KPI queries
- **shared-components**: Common UI library

**Benefits**:
- Independent deployment and scaling
- Technology flexibility
- Fault isolation
- Team autonomy

### 2. Material Design System

Consistent UI/UX based on Material Design 3:

- Design tokens (colors, typography, spacing)
- Component library
- Dark theme support
- Accessibility compliance

### 3. API-First Design

Frontend communicates with backend through well-defined APIs:

- RESTful APIs
- JSON payload
- CORS-enabled
- API versioning support

### 4. Progressive Enhancement

Core functionality works without JavaScript, enhanced with JS:

- Server-side rendering capability
- Graceful degradation
- Mobile-first responsive design

## Component Details

### Main Dashboard

**Technology**: Python (Flask) + Vanilla JavaScript
**Purpose**: Primary control center for O-RAN RIC platform

**Features**:
- Platform status overview (pods, services, uptime)
- xApp lifecycle management (list, restart)
- Real-time logs viewer
- Grafana dashboard integration (iframe)
- Beam Query UI integration (iframe)
- Platform information (namespaces, helm releases)

**API Endpoints**:
- `GET /api/platform/status` - Platform overview
- `GET /api/xapps` - List xApps
- `POST /api/xapps/<name>/restart` - Restart xApp
- `GET /api/logs` - Get pod logs
- `GET /api/platform/info` - Platform details

**Dependencies**:
- Flask (web framework)
- kubectl (Kubernetes CLI)
- Bootstrap 5 (UI framework)

### Beam Query UI

**Technology**: Python (WSGI) + Vanilla JavaScript
**Purpose**: Specialized interface for beam KPI queries

**Features**:
- Beam ID selection (0-7)
- KPI type filtering
- Time range selection
- Signal quality indicators
- Real-time data refresh

**Architecture**:
- WSGI application
- Proxy pattern for backend API
- Static file serving
- CORS handling

**Dependencies**:
- Gunicorn (WSGI server)
- KPIMON xApp (backend API)

### Shared Components

**Technology**: CSS + JavaScript
**Purpose**: Common UI library for consistent design

**Provides**:
- Material Design color palette
- O-RAN brand theming
- Typography scale
- Shape system
- Reusable components (StatusBadge, StatCard)
- Utility classes

## Data Flow

### 1. Platform Overview Data Flow

```
User → Main Dashboard → Kubernetes API
                         ├─ GET /pods
                         ├─ GET /services
                         └─ GET /namespaces
                      ← JSON Response
User ← Rendered UI ←
```

### 2. Beam KPI Query Data Flow

```
User → Beam Query UI → WSGI Proxy → KPIMON API → Redis
                                      /api/beam/{id}/kpi
      ← JSON Response ← JSON Response ←
```

### 3. xApp Restart Flow

```
User → Main Dashboard → kubectl delete pod → Kubernetes
                       (Deployment auto-recreates pod)
User ← Success Message ←
```

## Security Considerations

### Authentication & Authorization

- ServiceAccount for Kubernetes API access
- RBAC for fine-grained permissions
- Read-only access by default

### Network Security

- Ingress TLS termination
- Service-to-service mTLS (future)
- CORS policies

### Container Security

- Non-root user (UID 1000)
- Read-only root filesystem (future)
- Resource limits
- Health checks

## Deployment Architecture

### Kubernetes Deployment

```yaml
Namespace: ricxapp
├─ main-dashboard
│   ├─ Deployment (1 replica)
│   ├─ Service (NodePort 30500)
│   └─ ServiceAccount + RBAC
├─ beam-query-ui
│   ├─ Deployment (1 replica)
│   └─ Service (NodePort 30888)
└─ Ingress (unified entry point)
```

### Docker Compose (Local Development)

```yaml
services:
  - main-dashboard:5000
  - beam-query-ui:8888
```

## Technology Stack

### Frontend

- **UI Framework**: Bootstrap 5
- **Icons**: Material Icons
- **Charts**: Chart.js (future)
- **JavaScript**: Vanilla JS (no framework lock-in)

### Backend

- **Web Framework**: Flask (Python 3.11)
- **WSGI Server**: Gunicorn
- **API Client**: requests library
- **Kubernetes Client**: kubectl CLI

### Infrastructure

- **Container Runtime**: Docker
- **Orchestration**: Kubernetes
- **Ingress**: NGINX Ingress Controller
- **Storage**: Redis (for KPI data)

## Scalability Considerations

### Horizontal Scaling

- Stateless architecture enables easy replication
- Load balancing via Kubernetes Service
- Session affinity not required

### Performance Optimization

- Static asset caching
- Lazy loading for iframes
- API response caching (future)
- WebSocket for real-time updates (future)

## Future Enhancements

### Short-term (v2.1)

- WebSocket support for real-time updates
- Enhanced error handling
- User preferences storage
- Advanced filtering and search

### Mid-term (v2.5)

- GraphQL API support
- Advanced analytics dashboard
- Multi-cluster support
- Role-based access control UI

### Long-term (v3.0)

- AI-powered anomaly detection UI
- Predictive analytics dashboard
- Multi-tenancy support
- Custom dashboard builder

## References

- Material Design 3: https://m3.material.io/
- O-RAN SC: https://www.o-ran.org/
- Kubernetes Best Practices: https://kubernetes.io/docs/concepts/
