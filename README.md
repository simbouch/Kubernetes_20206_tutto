# 🚀 Kubernetes Learning Project

This is a complete tutorial project to learn Kubernetes deployment with Docker Desktop. This project demonstrates:
- Container orchestration with Kubernetes
- Liveness and readiness probes
- Self-healing capabilities
- Load balancing with multiple replicas
- Service exposure with LoadBalancer

## 📋 Prerequisites

Before starting, make sure you have:
1. **Docker Desktop** installed and running
2. **Kubernetes enabled** in Docker Desktop
3. **DockerHub account** (free account is fine)
4. **kubectl** command-line tool (comes with Docker Desktop)

## 🔧 Step-by-Step Setup

### Step 1: Enable Kubernetes on Docker Desktop

1. Open **Docker Desktop**
2. Click on the **Settings** icon (gear icon)
3. Go to **Kubernetes** tab
4. Check **"Enable Kubernetes"**
5. In **Cluster settings**:
   - Choose **"kind"**
   - Select **1 node**
   - Version: **1.31.1**
6. Click **"Apply & Restart"**
7. Wait for Kubernetes to install (this may take 5-10 minutes)
8. You should see a green indicator showing Kubernetes is running

### Step 2: Verify Kubernetes Installation

Open a terminal (PowerShell or Command Prompt) and run:

```bash
kubectl version --client
kubectl cluster-info
```

You should see information about your Kubernetes cluster.

### Step 3: Build the Docker Image

In the project directory, run:

```bash
# Replace 'yourdockerhubusername' with your actual DockerHub username
docker build -t yourdockerhubusername/kubernetes-demo-app:latest .
```

**What this does:**
- Builds a Docker image from the Dockerfile
- Tags it with your DockerHub username
- The image contains our Node.js application

### Step 4: Push Image to DockerHub

First, login to DockerHub:

```bash
docker login
```

Enter your DockerHub username and password when prompted.

Then push the image:

```bash
# Replace 'yourdockerhubusername' with your actual DockerHub username
docker push yourdockerhubusername/kubernetes-demo-app:latest
```

**Why push to DockerHub?**
- Kubernetes runs on a Linux VM with its own Docker daemon
- The VM needs to pull the image from a registry (DockerHub)
- This makes the image accessible to Kubernetes

### Step 5: Update Deployment File

Open `kubernetes-demo-deployment.yaml` and replace `yourdockerhubusername` with your actual DockerHub username on line 25:

```yaml
image: yourdockerhubusername/kubernetes-demo-app:latest
```

### Step 6: Deploy to Kubernetes

Apply the deployment:

```bash
kubectl apply -f kubernetes-demo-deployment.yaml
```

**What this does:**
- Creates a Deployment with 3 pod replicas
- Each pod runs a container with our application
- Configures liveness and readiness probes

Verify the deployment:

```bash
kubectl get deployments
kubectl get pods
```

You should see 3 pods running.

### Step 7: Create the Service

Apply the service:

```bash
kubectl apply -f kubernetes-demo-service.yaml
```

**What this does:**
- Creates a LoadBalancer service
- Exposes the application on port 8003
- Distributes traffic across all 3 pods

Verify the service:

```bash
kubectl get services
```

### Step 8: Access the Application

Open your web browser and go to:

```
http://localhost:8003
```

You should see the Kubernetes Demo Application homepage!

## 🧪 Testing Kubernetes Features

### Test 1: Self-Healing - Delete a Pod

1. List all pods:
   ```bash
   kubectl get pods
   ```

2. Copy one pod name and delete it:
   ```bash
   kubectl delete pod <pod-name>
   ```
   Example: `kubectl delete pod kubernetes-demo-app-7d8f9c5b6d-abc12`

3. Immediately list pods again:
   ```bash
   kubectl get pods
   ```

**What happens:**
- The pod is deleted
- ReplicaSet detects a missing replica
- A new pod is automatically created to maintain 3 replicas
- This demonstrates Kubernetes **self-healing**

### Test 2: Simulate Application Crash

1. Get a pod name:
   ```bash
   kubectl get pods
   ```

2. Execute a shell inside the pod:
   ```bash
   kubectl exec -it <pod-name> -- sh
   ```

3. Inside the pod, kill the main process (PID 1):
   ```bash
   kill 1
   ```

4. Exit and check pod status:
   ```bash
   kubectl get pods
   ```

**What happens:**
- The main process (Node.js server) is killed
- Kubernetes detects the container has crashed
- The container is automatically restarted
- The pod shows a restart count increase

### Test 3: Liveness Probe Failure

1. Open the application in your browser: `http://localhost:8003`

2. Click the **"Break Application"** button (or visit `http://localhost:8003/break`)

3. Visit the health endpoint: `http://localhost:8003/health`
   - You should see a 500 error status

4. Watch the pods:
   ```bash
   kubectl get pods -w
   ```
   (Press Ctrl+C to stop watching)

**What happens:**
- The `/break` endpoint sets the app to unhealthy state
- The `/health` endpoint starts returning 500 errors
- Kubernetes liveness probe detects failures
- After 3 consecutive failures (configured in deployment), Kubernetes restarts the container
- The application is restored to healthy state

### Test 4: Load Balancing

1. Refresh the homepage multiple times: `http://localhost:8003`

2. Notice the **Pod Name** changes
   - Each request may be handled by a different pod
   - This demonstrates load balancing across 3 replicas

## 📊 Useful Kubernetes Commands

### View Resources

```bash
# List all pods
kubectl get pods

# List all deployments
kubectl get deployments

# List all services
kubectl get services

# Get detailed information about a pod
kubectl describe pod <pod-name>

# Get detailed information about deployment
kubectl describe deployment kubernetes-demo-app

# Get detailed information about service
kubectl describe service kubernetes-demo-service
```

### View Logs

```bash
# View logs from a specific pod
kubectl logs <pod-name>

# Follow logs in real-time
kubectl logs -f <pod-name>

# View logs from previous container (if restarted)
kubectl logs <pod-name> --previous
```

### Scale the Application

```bash
# Scale to 5 replicas
kubectl scale deployment kubernetes-demo-app --replicas=5

# Scale back to 3 replicas
kubectl scale deployment kubernetes-demo-app --replicas=3

# Verify scaling
kubectl get pods
```

### Execute Commands in Pods

```bash
# Open a shell in a pod
kubectl exec -it <pod-name> -- sh

# Run a single command
kubectl exec <pod-name> -- ls -la

# Check environment variables
kubectl exec <pod-name> -- env
```

### Update the Application

If you make changes to the code:

```bash
# 1. Rebuild the image
docker build -t yourdockerhubusername/kubernetes-demo-app:latest .

# 2. Push to DockerHub
docker push yourdockerhubusername/kubernetes-demo-app:latest

# 3. Restart the deployment (force pull new image)
kubectl rollout restart deployment kubernetes-demo-app

# 4. Check rollout status
kubectl rollout status deployment kubernetes-demo-app
```

### Clean Up

To remove everything:

```bash
# Delete the service
kubectl delete -f kubernetes-demo-service.yaml

# Delete the deployment
kubectl delete -f kubernetes-demo-deployment.yaml

# Verify everything is deleted
kubectl get all
```

## 🎓 What You Learned

By completing this tutorial, you learned:

1. **Containerization**: How to package an application in a Docker container
2. **Container Registry**: How to push images to DockerHub
3. **Kubernetes Deployment**: How to deploy applications to Kubernetes
4. **Replicas**: How to run multiple instances for high availability
5. **Self-Healing**: How Kubernetes automatically restarts failed containers
6. **Health Checks**: How liveness and readiness probes work
7. **Load Balancing**: How traffic is distributed across pods
8. **Service Exposure**: How to expose applications using LoadBalancer
9. **kubectl Commands**: Essential commands for managing Kubernetes resources

## 🔍 Understanding the Files

### `server.js`
- Node.js Express application
- Provides `/health` endpoint for Kubernetes probes
- Provides `/break` endpoint to simulate failures
- Shows pod information and request counts

### `Dockerfile`
- Instructions to build the Docker image
- Uses Node.js 18 Alpine (lightweight)
- Copies application files and installs dependencies

### `kubernetes-demo-deployment.yaml`
- Defines the Deployment resource
- Specifies 3 replicas
- Configures liveness and readiness probes
- Sets resource limits

### `kubernetes-demo-service.yaml`
- Defines the Service resource
- Type: LoadBalancer (exposes externally)
- Maps port 8003 (external) to 3000 (container)

## 🐛 Troubleshooting

### Pods not starting?

```bash
# Check pod status
kubectl get pods

# Check pod details
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>
```

### Can't access localhost:8003?

1. Verify service is running:
   ```bash
   kubectl get services
   ```

2. Check if Kubernetes is enabled in Docker Desktop

3. Try restarting Docker Desktop

### Image pull errors?

1. Verify image exists on DockerHub
2. Check image name in deployment.yaml matches your DockerHub username
3. Make sure you pushed the image: `docker push yourdockerhubusername/kubernetes-demo-app:latest`

## 📚 Next Steps

To continue learning Kubernetes:

1. Try adding environment variables to the deployment
2. Experiment with different replica counts
3. Add a readiness probe with different settings
4. Try using ConfigMaps and Secrets
5. Explore Kubernetes Ingress for advanced routing
6. Learn about StatefulSets for stateful applications
7. Study Persistent Volumes for data storage

## 📝 Notes

- This project uses Docker Desktop's built-in Kubernetes
- The LoadBalancer service works on localhost because Docker Desktop provides this
- In production, you'd use cloud providers (AWS, GCP, Azure) for LoadBalancer services
- The application is intentionally simple to focus on Kubernetes concepts

---

**Happy Learning! 🎉**

If you have questions or issues, review the troubleshooting section or check the Kubernetes documentation.

