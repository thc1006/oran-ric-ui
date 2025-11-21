# O-RAN RIC Unified Dashboard - Development Guide

**Version**: 2.0.0
**Last Updated**: 2025-11-21

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+ (optional, for future enhancements)
- Docker 20+
- kubectl
- Access to Kubernetes cluster

### Repository Structure

```
oran-ric-ui/
├── packages/
│   ├── main-dashboard/      # Main dashboard application
│   ├── beam-query-ui/       # Beam KPI query interface
│   └── shared-components/   # Shared UI library
├── deploy/
│   ├── kubernetes/          # K8s manifests
│   └── docker-compose.yml   # Local development
├── docs/                    # Documentation
├── scripts/                 # Development scripts
└── README.md
```

### Local Development Setup

#### Option 1: Docker Compose (Recommended)

```bash
# Clone repository
cd /home/thc1006/dev/oran-ric-ui

# Start all services
docker-compose -f deploy/docker-compose.yml up

# Access services
open http://localhost:5000   # Main Dashboard
open http://localhost:8888   # Beam Query UI
```

#### Option 2: Direct Python Execution

```bash
# Terminal 1: Main Dashboard
cd packages/main-dashboard
pip install -r requirements.txt
python3 api_server.py

# Terminal 2: Beam Query UI
cd packages/beam-query-ui
pip install -r requirements.txt
python3 server.py 8888
```

## Development Workflow

### Branch Strategy

- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: Feature branches
- `bugfix/*`: Bug fix branches
- `release/*`: Release preparation

### Commit Messages

Follow Conventional Commits:

```
<type>(<scope>): <subject>

Types: feat, fix, docs, style, refactor, test, chore
Scope: main-dashboard, beam-query-ui, shared-components, deploy, docs

Examples:
feat(main-dashboard): add xApp restart functionality
fix(beam-query-ui): correct signal quality thresholds
docs(architecture): update deployment diagram
```

### Code Style

#### Python

- Follow PEP 8
- Use type hints
- Docstrings for public functions
- Line length: 100 characters

```python
def get_platform_status() -> Dict[str, Any]:
    """
    Get platform status overview.
    
    Returns:
        Dictionary containing platform metrics
    """
    pass
```

#### JavaScript

- Use ES6+ features
- Camel case for variables
- JSDoc for documentation
- 4-space indentation

```javascript
/**
 * Load platform overview data
 * @returns {Promise<void>}
 */
async function loadOverview() {
    // Implementation
}
```

#### CSS

- BEM naming convention (where applicable)
- CSS variables for theming
- Mobile-first media queries

```css
.oran-card {
    /* Component styles */
}

.oran-card__header {
    /* Element styles */
}

.oran-card--highlighted {
    /* Modifier styles */
}
```

## Testing

### Unit Tests (Future)

```bash
# Python tests
pytest packages/main-dashboard/tests/

# JavaScript tests
npm test
```

### Integration Tests

```bash
# Test with docker-compose
docker-compose -f deploy/docker-compose.yml up -d
./scripts/test-integration.sh
```

### Manual Testing Checklist

- [ ] Platform overview loads correctly
- [ ] xApp list displays
- [ ] xApp restart works
- [ ] Logs viewer functions
- [ ] Beam Query UI loads in iframe
- [ ] Grafana iframe works
- [ ] All status badges render correctly
- [ ] Responsive design on mobile
- [ ] Dark theme toggle (future)

## Building & Packaging

### Build Docker Images

```bash
# Build all images
./scripts/build-all.sh

# Build specific image
docker build -t oran-ric-ui/main-dashboard:2.0.0 packages/main-dashboard
```

### Tag and Push Images

```bash
# Tag for registry
docker tag oran-ric-ui/main-dashboard:2.0.0 registry.example.com/oran-ric-ui/main-dashboard:2.0.0

# Push to registry
docker push registry.example.com/oran-ric-ui/main-dashboard:2.0.0
```

## Debugging

### Debug Flask Application

```bash
cd packages/main-dashboard
export FLASK_ENV=development
export FLASK_DEBUG=1
python3 api_server.py
```

### Debug in Container

```bash
# Get shell in running container
docker exec -it <container-id> /bin/bash

# View logs
docker logs -f <container-id>

# In Kubernetes
kubectl logs -f <pod-name> -n ricxapp
kubectl exec -it <pod-name> -n ricxapp -- /bin/bash
```

### Common Issues

#### kubectl not found

```bash
# Install kubectl in container
apt-get update && apt-get install -y kubectl
```

#### CORS errors

Check API server CORS configuration:

```python
CORS(app, resources={r"/*": {"origins": "*"}})
```

#### 404 on API calls

Verify backend URLs in configuration:

```javascript
const CONFIG = {
    API_BASE_URL: window.location.origin,
    BEAM_QUERY_URL: 'http://localhost:30888'
};
```

## Performance Profiling

### Python Profiling

```python
import cProfile
import pstats

cProfile.run('app.run()', 'output.prof')
stats = pstats.Stats('output.prof')
stats.sort_stats('cumulative')
stats.print_stats()
```

### Browser Performance

- Use Chrome DevTools Performance tab
- Check Network waterfall
- Monitor JavaScript heap usage

## Contributing

### Pull Request Process

1. Create feature branch from `develop`
2. Implement changes with tests
3. Update documentation
4. Run linters and tests
5. Create PR with description
6. Wait for code review
7. Address feedback
8. Merge after approval

### Code Review Guidelines

Reviewers should check:

- Code follows style guide
- Tests are comprehensive
- Documentation is updated
- No security vulnerabilities
- Performance impact is acceptable

## Release Process

1. Update version in all `package.json` files
2. Update CHANGELOG.md
3. Create release branch
4. Build and test Docker images
5. Tag release: `v2.0.0`
6. Deploy to staging
7. QA testing
8. Deploy to production
9. Create GitHub release

## Resources

### Documentation

- [Architecture](ARCHITECTURE.md)
- [Deployment Guide](DEPLOYMENT.md)
- [API Reference](API_REFERENCE.md) (future)

### External Resources

- [Material Design 3](https://m3.material.io/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [Kubernetes Docs](https://kubernetes.io/docs/)
- [O-RAN SC](https://docs.o-ran-sc.org/)

### Tools

- [Postman](https://www.postman.com/) - API testing
- [k9s](https://k9scli.io/) - Kubernetes CLI UI
- [Docker Desktop](https://www.docker.com/products/docker-desktop)

## Support

For questions or issues:

- Create GitHub issue
- Contact: thc1006

---

Happy coding! 🚀
