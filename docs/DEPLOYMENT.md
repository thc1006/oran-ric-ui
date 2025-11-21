# O-RAN RIC Unified Dashboard - Deployment Guide

**Version**: 2.0.0
**Last Updated**: 2025-11-21

## Deployment Options

1. Kubernetes (Production)
2. Docker Compose (Development/Testing)
3. Direct Python (Local Development)

## Prerequisites

- Kubernetes cluster (v1.24+)
- kubectl configured
- Docker registry access
- Helm 3.x (optional)

## Kubernetes Deployment

### Quick Deploy

```bash
# Apply all manifests
kubectl apply -f deploy/kubernetes/

# Verify deployment
kubectl get pods -n ricxapp
kubectl get svc -n ricxapp
```

### Step-by-Step Deployment

#### 1. Create Namespace (if not exists)

```bash
kubectl create namespace ricxapp
```

#### 2. Deploy Main Dashboard

```bash
kubectl apply -f deploy/kubernetes/main-dashboard.yaml

# Verify
kubectl get deploy main-dashboard -n ricxapp
kubectl logs -f deployment/main-dashboard -n ricxapp
```

#### 3. Deploy Beam Query UI

```bash
kubectl apply -f deploy/kubernetes/beam-query-ui.yaml

# Verify
kubectl get deploy beam-query-ui -n ricxapp
kubectl logs -f deployment/beam-query-ui -n ricxapp
```

#### 4. Configure Ingress (Optional)

```bash
kubectl apply -f deploy/kubernetes/ingress.yaml

# Add to /etc/hosts
echo "192.168.10.65 oran-ric.local" | sudo tee -a /etc/hosts
```

### Access Services

```bash
# Main Dashboard (NodePort)
open http://<node-ip>:30500

# Beam Query UI (NodePort)
open http://<node-ip>:30888

# Via Ingress
open http://oran-ric.local
```

## Docker Compose Deployment

### Start Services

```bash
# Start in foreground
docker-compose -f deploy/docker-compose.yml up

# Start in background
docker-compose -f deploy/docker-compose.yml up -d

# View logs
docker-compose -f deploy/docker-compose.yml logs -f
```

### Stop Services

```bash
docker-compose -f deploy/docker-compose.yml down

# Remove volumes
docker-compose -f deploy/docker-compose.yml down -v
```

## Configuration

### Environment Variables

#### Main Dashboard

```yaml
env:
- name: PORT
  value: "5000"
- name: GRAFANA_URL
  value: "http://grafana:3000"
- name: BEAM_QUERY_URL
  value: "http://beam-query-ui:8888"
- name: AUTO_REFRESH_INTERVAL
  value: "30000"  # milliseconds
```

#### Beam Query UI

```yaml
env:
- name: BACKEND_API_URL
  value: "http://kpimon:8081"
```

### Resource Limits

Adjust based on cluster capacity:

```yaml
resources:
  requests:
    cpu: 100m
    memory: 128Mi
  limits:
    cpu: 500m
    memory: 512Mi
```

### Scaling

```bash
# Scale main-dashboard
kubectl scale deploy main-dashboard --replicas=3 -n ricxapp

# Auto-scaling (HPA)
kubectl autoscale deploy main-dashboard \
  --cpu-percent=80 \
  --min=1 \
  --max=5 \
  -n ricxapp
```

## Monitoring

### Health Checks

```bash
# Main Dashboard
curl http://<node-ip>:30500/health

# Beam Query UI
curl http://<node-ip>:30888/
```

### Logs

```bash
# Kubernetes
kubectl logs -f deployment/main-dashboard -n ricxapp
kubectl logs -f deployment/beam-query-ui -n ricxapp

# Docker Compose
docker-compose logs -f main-dashboard
docker-compose logs -f beam-query-ui
```

### Metrics

```bash
# Pod resource usage
kubectl top pods -n ricxapp

# Node resource usage
kubectl top nodes
```

## Troubleshooting

### Pods not starting

```bash
# Check events
kubectl describe pod <pod-name> -n ricxapp

# Check logs
kubectl logs <pod-name> -n ricxapp

# Common issues:
# - Image pull error: Check image name and registry access
# - CrashLoopBackOff: Check logs for application errors
# - Pending: Check resource availability
```

### Cannot access UI

```bash
# Check service
kubectl get svc -n ricxapp

# Check endpoints
kubectl get endpoints -n ricxapp

# Test from within cluster
kubectl run -it --rm debug --image=curlimages/curl --restart=Never -- \
  curl http://main-dashboard:5000/health
```

### kubectl access issues

```bash
# Check RBAC
kubectl get serviceaccount main-dashboard -n ricxapp
kubectl get clusterrole dashboard-reader
kubectl get clusterrolebinding dashboard-reader-binding

# Test access
kubectl auth can-i list pods --as=system:serviceaccount:ricxapp:main-dashboard
```

## Backup & Restore

### Backup Configuration

```bash
# Export current deployment
kubectl get deploy main-dashboard -n ricxapp -o yaml > main-dashboard-backup.yaml
kubectl get deploy beam-query-ui -n ricxapp -o yaml > beam-query-ui-backup.yaml
```

### Restore

```bash
kubectl apply -f main-dashboard-backup.yaml
kubectl apply -f beam-query-ui-backup.yaml
```

## Upgrade

### Rolling Update

```bash
# Update image
kubectl set image deploy/main-dashboard \
  main-dashboard=oran-ric-ui/main-dashboard:2.1.0 \
  -n ricxapp

# Monitor rollout
kubectl rollout status deploy/main-dashboard -n ricxapp

# Rollback if needed
kubectl rollout undo deploy/main-dashboard -n ricxapp
```

### Zero-Downtime Upgrade

```yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
```

## Security Hardening

### Network Policies

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: main-dashboard-netpol
  namespace: ricxapp
spec:
  podSelector:
    matchLabels:
      app: main-dashboard
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: ingress-nginx
    ports:
    - protocol: TCP
      port: 5000
  egress:
  - to:
    - namespaceSelector: {}
    ports:
    - protocol: TCP
      port: 443  # Kubernetes API
```

### Pod Security Standards

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: main-dashboard
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    fsGroup: 1000
    seccompProfile:
      type: RuntimeDefault
  containers:
  - name: main-dashboard
    securityContext:
      allowPrivilegeEscalation: false
      capabilities:
        drop:
        - ALL
      readOnlyRootFilesystem: true
```

## Production Checklist

- [ ] Resource limits configured
- [ ] Health checks enabled
- [ ] Logging configured
- [ ] Monitoring set up
- [ ] Backups configured
- [ ] Security policies applied
- [ ] TLS certificates configured
- [ ] DNS records created
- [ ] Load testing completed
- [ ] Disaster recovery plan documented

---

For questions, contact: thc1006
