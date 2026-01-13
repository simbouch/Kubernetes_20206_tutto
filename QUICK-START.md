# ⚡ Quick Start Guide

This is a condensed version for quick reference. For detailed explanations, see [README.md](README.md).

## 🚀 Quick Setup (5 Steps)

### 1️⃣ Enable Kubernetes in Docker Desktop
- Open Docker Desktop → Settings → Kubernetes
- Enable Kubernetes (kind, 1 node, v1.31.1)
- Wait for installation

### 2️⃣ Build & Push Docker Image
```bash
# Replace 'yourdockerhubusername' with your DockerHub username
docker login
docker build -t yourdockerhubusername/kubernetes-demo-app:latest .
docker push yourdockerhubusername/kubernetes-demo-app:latest
```

### 3️⃣ Update Deployment File
Edit `kubernetes-demo-deployment.yaml` line 25:
```yaml
image: yourdockerhubusername/kubernetes-demo-app:latest
```

### 4️⃣ Deploy to Kubernetes
```bash
kubectl apply -f kubernetes-demo-deployment.yaml
kubectl apply -f kubernetes-demo-service.yaml
```

### 5️⃣ Access Application
Open browser: `http://localhost:8003`

## 🧪 Quick Tests

### Delete a Pod (Self-Healing)
```bash
kubectl get pods
kubectl delete pod <pod-name>
kubectl get pods  # Watch new pod being created
```

### Crash a Container
```bash
kubectl exec -it <pod-name> -- sh
kill 1
```

### Break Liveness Probe
1. Visit: `http://localhost:8003/break`
2. Check: `http://localhost:8003/health` (should return 500)
3. Watch: `kubectl get pods -w` (container will restart)

## 📋 Essential Commands

```bash
# View resources
kubectl get pods
kubectl get deployments
kubectl get services

# View logs
kubectl logs <pod-name>
kubectl logs -f <pod-name>  # Follow logs

# Describe resources
kubectl describe pod <pod-name>
kubectl describe deployment kubernetes-demo-app

# Scale
kubectl scale deployment kubernetes-demo-app --replicas=5

# Update after code changes
docker build -t yourdockerhubusername/kubernetes-demo-app:latest .
docker push yourdockerhubusername/kubernetes-demo-app:latest
kubectl rollout restart deployment kubernetes-demo-app

# Clean up
kubectl delete -f kubernetes-demo-service.yaml
kubectl delete -f kubernetes-demo-deployment.yaml
```

## 🎯 What to Observe

- **Pod Names**: Change when you refresh the homepage (load balancing)
- **Request Count**: Increases with each request
- **Self-Healing**: Deleted pods are automatically recreated
- **Auto-Restart**: Broken containers restart automatically after liveness probe fails

---

For detailed explanations and troubleshooting, see [README.md](README.md)

