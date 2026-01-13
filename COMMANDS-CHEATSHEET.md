# 📝 Kubernetes Commands Cheat Sheet

## 🔍 Viewing Resources

### Pods
```bash
# List all pods
kubectl get pods

# List pods with more details
kubectl get pods -o wide

# Watch pods in real-time (Ctrl+C to stop)
kubectl get pods -w

# Get detailed information about a specific pod
kubectl describe pod <pod-name>

# Get pod in YAML format
kubectl get pod <pod-name> -o yaml
```

### Deployments
```bash
# List all deployments
kubectl get deployments

# Describe a deployment
kubectl describe deployment kubernetes-demo-app

# Get deployment in YAML format
kubectl get deployment kubernetes-demo-app -o yaml
```

### Services
```bash
# List all services
kubectl get services

# Describe a service
kubectl describe service kubernetes-demo-service

# Get service endpoints
kubectl get endpoints
```

### All Resources
```bash
# List all resources in current namespace
kubectl get all

# List all resources with labels
kubectl get all --show-labels
```

## 📋 Logs and Debugging

```bash
# View logs from a pod
kubectl logs <pod-name>

# Follow logs in real-time
kubectl logs -f <pod-name>

# View logs from previous container (if crashed/restarted)
kubectl logs <pod-name> --previous

# View logs from specific container in a pod (if multiple containers)
kubectl logs <pod-name> -c <container-name>

# View last 50 lines of logs
kubectl logs <pod-name> --tail=50
```

## 🔧 Executing Commands

```bash
# Open interactive shell in a pod
kubectl exec -it <pod-name> -- sh

# Open bash shell (if available)
kubectl exec -it <pod-name> -- bash

# Execute a single command
kubectl exec <pod-name> -- ls -la

# Check environment variables
kubectl exec <pod-name> -- env

# Check running processes
kubectl exec <pod-name> -- ps aux
```

## 📊 Deployment Management

### Apply Changes
```bash
# Apply a configuration file
kubectl apply -f kubernetes-demo-deployment.yaml

# Apply all YAML files in current directory
kubectl apply -f .

# Apply from a URL
kubectl apply -f https://example.com/deployment.yaml
```

### Scaling
```bash
# Scale deployment to 5 replicas
kubectl scale deployment kubernetes-demo-app --replicas=5

# Scale to 1 replica
kubectl scale deployment kubernetes-demo-app --replicas=1

# Auto-scale based on CPU (requires metrics-server)
kubectl autoscale deployment kubernetes-demo-app --min=2 --max=10 --cpu-percent=80
```

### Rolling Updates
```bash
# Update image
kubectl set image deployment/kubernetes-demo-app kubernetes-demo-container=yourdockerhubusername/kubernetes-demo-app:v2

# Restart deployment (pulls latest image)
kubectl rollout restart deployment kubernetes-demo-app

# Check rollout status
kubectl rollout status deployment kubernetes-demo-app

# View rollout history
kubectl rollout history deployment kubernetes-demo-app

# Rollback to previous version
kubectl rollout undo deployment kubernetes-demo-app

# Rollback to specific revision
kubectl rollout undo deployment kubernetes-demo-app --to-revision=2
```

## 🗑️ Deleting Resources

```bash
# Delete a pod (will be recreated by ReplicaSet)
kubectl delete pod <pod-name>

# Delete using configuration file
kubectl delete -f kubernetes-demo-deployment.yaml

# Delete deployment by name
kubectl delete deployment kubernetes-demo-app

# Delete service by name
kubectl delete service kubernetes-demo-service

# Delete all resources with a label
kubectl delete all -l app=kubernetes-demo

# Force delete a pod (use with caution)
kubectl delete pod <pod-name> --force --grace-period=0
```

## 🔄 Port Forwarding

```bash
# Forward local port 8080 to pod port 3000
kubectl port-forward <pod-name> 8080:3000

# Forward to a service
kubectl port-forward service/kubernetes-demo-service 8080:8003

# Forward and run in background
kubectl port-forward <pod-name> 8080:3000 &
```

## 📝 Editing Resources

```bash
# Edit deployment in default editor
kubectl edit deployment kubernetes-demo-app

# Edit service
kubectl edit service kubernetes-demo-service

# Edit pod (limited changes allowed)
kubectl edit pod <pod-name>
```

## 🏷️ Labels and Selectors

```bash
# Show labels
kubectl get pods --show-labels

# Filter by label
kubectl get pods -l app=kubernetes-demo

# Add label to pod
kubectl label pod <pod-name> environment=production

# Remove label from pod
kubectl label pod <pod-name> environment-

# Update existing label
kubectl label pod <pod-name> environment=staging --overwrite
```

## 📊 Resource Usage

```bash
# View resource usage (requires metrics-server)
kubectl top nodes
kubectl top pods

# View resource usage for specific pod
kubectl top pod <pod-name>
```

## 🔍 Troubleshooting Commands

```bash
# Check cluster info
kubectl cluster-info

# Check cluster health
kubectl get componentstatuses

# Check events
kubectl get events

# Check events sorted by time
kubectl get events --sort-by=.metadata.creationTimestamp

# Describe node
kubectl describe node

# Check API resources
kubectl api-resources

# Check API versions
kubectl api-versions
```

## 🎯 Context and Namespaces

```bash
# View current context
kubectl config current-context

# List all contexts
kubectl config get-contexts

# Switch context
kubectl config use-context <context-name>

# List namespaces
kubectl get namespaces

# Create namespace
kubectl create namespace <namespace-name>

# Use specific namespace
kubectl get pods -n <namespace-name>

# Set default namespace
kubectl config set-context --current --namespace=<namespace-name>
```

## 💡 Useful Shortcuts

```bash
# Short names
kubectl get po          # pods
kubectl get svc         # services
kubectl get deploy      # deployments
kubectl get rs          # replicasets
kubectl get ns          # namespaces

# Multiple resources
kubectl get pods,services

# Output formats
kubectl get pods -o wide
kubectl get pods -o yaml
kubectl get pods -o json
kubectl get pods -o name
```

## 🚀 Quick Workflows

### Deploy New Version
```bash
docker build -t yourdockerhubusername/kubernetes-demo-app:v2 .
docker push yourdockerhubusername/kubernetes-demo-app:v2
kubectl set image deployment/kubernetes-demo-app kubernetes-demo-container=yourdockerhubusername/kubernetes-demo-app:v2
kubectl rollout status deployment kubernetes-demo-app
```

### Debug a Failing Pod
```bash
kubectl get pods
kubectl describe pod <pod-name>
kubectl logs <pod-name>
kubectl logs <pod-name> --previous
kubectl exec -it <pod-name> -- sh
```

### Complete Cleanup
```bash
kubectl delete -f kubernetes-demo-service.yaml
kubectl delete -f kubernetes-demo-deployment.yaml
kubectl get all  # Verify everything is deleted
```

---

**Tip**: Use `kubectl explain <resource>` to get documentation about any resource.
Example: `kubectl explain pod`, `kubectl explain deployment.spec`

