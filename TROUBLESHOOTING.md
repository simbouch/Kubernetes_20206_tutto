# 🔧 Troubleshooting Guide

Common issues and their solutions when working with this Kubernetes project.

## 🚫 Docker Desktop Issues

### Kubernetes Not Starting

**Symptoms:**
- Kubernetes indicator in Docker Desktop shows error
- `kubectl` commands fail with connection errors

**Solutions:**
1. **Reset Kubernetes**:
   - Docker Desktop → Settings → Kubernetes
   - Click "Reset Kubernetes Cluster"
   - Wait for reinstallation

2. **Restart Docker Desktop**:
   - Right-click Docker Desktop icon → Quit
   - Start Docker Desktop again

3. **Check Resources**:
   - Docker Desktop → Settings → Resources
   - Ensure at least 4GB RAM allocated
   - Ensure at least 2 CPUs allocated

4. **Check WSL2** (Windows):
   - Make sure WSL2 is installed and updated
   - Run: `wsl --update`

### Kubernetes Enabled But Not Working

**Check:**
```bash
kubectl cluster-info
```

**If fails:**
```bash
# Check Docker Desktop is running
docker ps

# Check kubectl is installed
kubectl version --client

# Check context
kubectl config current-context
```

## 🐳 Docker Image Issues

### Cannot Build Image

**Error:** `docker: command not found`

**Solution:**
- Make sure Docker Desktop is running
- Restart your terminal/PowerShell

**Error:** `Cannot connect to Docker daemon`

**Solution:**
- Start Docker Desktop
- Wait for it to fully start (whale icon should be steady)

### Cannot Push to DockerHub

**Error:** `denied: requested access to the resource is denied`

**Solutions:**
1. **Login first**:
   ```bash
   docker login
   ```

2. **Check image name**:
   - Must be: `yourdockerhubusername/kubernetes-demo-app:latest`
   - Username must match your DockerHub account
   - Username is case-sensitive

3. **Verify image exists locally**:
   ```bash
   docker images | grep kubernetes-demo-app
   ```

**Error:** `unauthorized: authentication required`

**Solution:**
```bash
# Logout and login again
docker logout
docker login
```

## ☸️ Kubernetes Deployment Issues

### Pods Not Starting

**Check pod status:**
```bash
kubectl get pods
```

**Common statuses and solutions:**

#### `ImagePullBackOff` or `ErrImagePull`

**Cause:** Kubernetes cannot pull the image from DockerHub

**Solutions:**
1. **Verify image exists on DockerHub**:
   - Go to https://hub.docker.com
   - Login and check your repositories
   - Verify `kubernetes-demo-app` exists

2. **Check image name in deployment**:
   ```bash
   kubectl describe deployment kubernetes-demo-app
   ```
   - Look for "Image:" field
   - Must match exactly: `yourdockerhubusername/kubernetes-demo-app:latest`

3. **Make image public** (if private):
   - Go to DockerHub → Repository Settings
   - Change visibility to Public

4. **Re-push image**:
   ```bash
   docker push yourdockerhubusername/kubernetes-demo-app:latest
   ```

#### `CrashLoopBackOff`

**Cause:** Container starts but immediately crashes

**Debug:**
```bash
# Check logs
kubectl logs <pod-name>

# Check previous logs (from crashed container)
kubectl logs <pod-name> --previous

# Describe pod for events
kubectl describe pod <pod-name>
```

**Common causes:**
- Application error in code
- Missing dependencies
- Port already in use
- Environment variable missing

#### `Pending`

**Cause:** Pod cannot be scheduled

**Debug:**
```bash
kubectl describe pod <pod-name>
```

**Common causes:**
- Insufficient resources (CPU/memory)
- Node not ready

**Solution:**
- Reduce resource requests in deployment.yaml
- Or increase Docker Desktop resources

#### `CreateContainerConfigError`

**Cause:** Configuration issue

**Debug:**
```bash
kubectl describe pod <pod-name>
```

**Common causes:**
- Missing ConfigMap or Secret
- Invalid environment variable reference

### Service Not Accessible

**Cannot access localhost:8003**

**Check service:**
```bash
kubectl get services
```

**Verify:**
- TYPE should be `LoadBalancer`
- PORT(S) should show `8003:xxxxx/TCP`

**Solutions:**

1. **Check service is running**:
   ```bash
   kubectl describe service kubernetes-demo-service
   ```

2. **Check endpoints**:
   ```bash
   kubectl get endpoints kubernetes-demo-service
   ```
   - Should show IP addresses of pods
   - If empty, pods might not be ready

3. **Check pods are ready**:
   ```bash
   kubectl get pods
   ```
   - All should show `READY 1/1`
   - STATUS should be `Running`

4. **Try port-forward as alternative**:
   ```bash
   kubectl port-forward service/kubernetes-demo-service 8003:8003
   ```
   - Then try `localhost:8003`

5. **Check firewall**:
   - Windows Firewall might block the port
   - Try temporarily disabling firewall

6. **Restart Docker Desktop**:
   - Sometimes LoadBalancer needs Docker Desktop restart

## 🔍 kubectl Command Issues

### `kubectl: command not found`

**Windows:**
- kubectl should come with Docker Desktop
- Restart terminal after installing Docker Desktop
- Check: `C:\Program Files\Docker\Docker\resources\bin\kubectl.exe`

**Manual install:**
```powershell
# Download kubectl
curl.exe -LO "https://dl.k8s.io/release/v1.31.0/bin/windows/amd64/kubectl.exe"

# Add to PATH or move to a directory in PATH
```

### `The connection to the server localhost:8080 was refused`

**Cause:** kubectl cannot connect to Kubernetes cluster

**Solutions:**
1. **Check Kubernetes is enabled** in Docker Desktop

2. **Check context**:
   ```bash
   kubectl config current-context
   ```
   - Should show `docker-desktop` or similar

3. **Set context**:
   ```bash
   kubectl config use-context docker-desktop
   ```

### `error: You must be logged in to the server (Unauthorized)`

**Solution:**
```bash
# Reset context
kubectl config use-context docker-desktop
```

## 🧪 Testing Issues

### Liveness Probe Not Restarting Container

**After visiting /break, container doesn't restart**

**Check:**
1. **Wait longer** - It takes time:
   - Initial delay: 10 seconds
   - Check every: 5 seconds
   - Fail threshold: 3 times
   - Total: ~25-30 seconds

2. **Watch pods**:
   ```bash
   kubectl get pods -w
   ```
   - Look for RESTARTS count to increase

3. **Check probe configuration**:
   ```bash
   kubectl describe pod <pod-name>
   ```
   - Look for "Liveness" section

4. **Check logs**:
   ```bash
   kubectl logs <pod-name>
   ```

### Pod Deleted But Not Recreated

**Cause:** Deployment might be deleted

**Check:**
```bash
kubectl get deployments
```

**If no deployment:**
```bash
kubectl apply -f kubernetes-demo-deployment.yaml
```

## 📊 General Debugging Workflow

When something doesn't work:

1. **Check all resources**:
   ```bash
   kubectl get all
   ```

2. **Check specific resource**:
   ```bash
   kubectl describe deployment kubernetes-demo-app
   kubectl describe service kubernetes-demo-service
   kubectl describe pod <pod-name>
   ```

3. **Check logs**:
   ```bash
   kubectl logs <pod-name>
   kubectl logs <pod-name> --previous
   ```

4. **Check events**:
   ```bash
   kubectl get events --sort-by=.metadata.creationTimestamp
   ```

5. **Try to exec into pod**:
   ```bash
   kubectl exec -it <pod-name> -- sh
   ```

## 🔄 Reset Everything

If nothing works, start fresh:

```bash
# 1. Delete all Kubernetes resources
kubectl delete -f kubernetes-demo-service.yaml
kubectl delete -f kubernetes-demo-deployment.yaml

# 2. Verify deletion
kubectl get all

# 3. Rebuild image
docker build -t yourdockerhubusername/kubernetes-demo-app:latest .

# 4. Push image
docker push yourdockerhubusername/kubernetes-demo-app:latest

# 5. Redeploy
kubectl apply -f kubernetes-demo-deployment.yaml
kubectl apply -f kubernetes-demo-service.yaml

# 6. Wait and check
kubectl get pods -w
```

## 💡 Pro Tips

1. **Always check logs first** - Most issues are visible in logs

2. **Use describe** - Shows events and configuration issues

3. **Watch pods** - Use `-w` flag to see real-time changes

4. **Check events** - System-wide events show what Kubernetes is doing

5. **One change at a time** - Easier to identify what caused an issue

6. **Keep terminal open** - Don't close terminal with running kubectl commands

---

Still having issues? Check the [README.md](README.md) for detailed setup instructions.

