# ✅ Step-by-Step Checklist

Follow this checklist to complete the Kubernetes exercise. Check off each step as you complete it.

## 📋 Pre-Deployment Checklist

### Docker Desktop Setup
- [ ] Docker Desktop is installed
- [ ] Docker Desktop is running (check system tray)
- [ ] Open Docker Desktop Settings
- [ ] Go to Kubernetes tab
- [ ] Enable Kubernetes checkbox is checked
- [ ] Cluster type is set to "kind"
- [ ] Node count is set to 1
- [ ] Kubernetes version is 1.31.1
- [ ] Click "Apply & Restart"
- [ ] Wait for Kubernetes to install (green indicator)

### Verify Installation
- [ ] Open PowerShell or Terminal
- [ ] Run: `kubectl version --client` (should show version)
- [ ] Run: `kubectl cluster-info` (should show cluster info)
- [ ] Run: `docker --version` (should show Docker version)

### DockerHub Account
- [ ] Have a DockerHub account (or create one at https://hub.docker.com)
- [ ] Know your DockerHub username
- [ ] Can login to DockerHub

## 🐳 Docker Image Checklist

### Build Image
- [ ] Open terminal in project directory
- [ ] Run: `docker login`
- [ ] Enter DockerHub username
- [ ] Enter DockerHub password
- [ ] Login successful
- [ ] Run: `docker build -t YOURUSERNAME/kubernetes-demo-app:latest .`
  - Replace YOURUSERNAME with your actual DockerHub username
- [ ] Build completes successfully
- [ ] Run: `docker images | grep kubernetes-demo-app`
- [ ] Verify image appears in list

### Push Image
- [ ] Run: `docker push YOURUSERNAME/kubernetes-demo-app:latest`
  - Replace YOURUSERNAME with your actual DockerHub username
- [ ] Push completes successfully
- [ ] Go to https://hub.docker.com
- [ ] Login to DockerHub website
- [ ] Verify `kubernetes-demo-app` repository exists
- [ ] Verify repository is Public (not Private)

## ⚙️ Configuration Checklist

### Update Deployment File
- [ ] Open `kubernetes-demo-deployment.yaml` in editor
- [ ] Find line 25: `image: yourdockerhubusername/kubernetes-demo-app:latest`
- [ ] Replace `yourdockerhubusername` with YOUR actual DockerHub username
- [ ] Save the file
- [ ] Double-check the username is correct

## ☸️ Kubernetes Deployment Checklist

### Deploy Application
- [ ] Open terminal in project directory
- [ ] Run: `kubectl apply -f kubernetes-demo-deployment.yaml`
- [ ] See message: "deployment.apps/kubernetes-demo-app created"
- [ ] Run: `kubectl get deployments`
- [ ] Verify deployment appears
- [ ] Run: `kubectl get pods`
- [ ] Wait until all 3 pods show STATUS: Running
- [ ] Wait until all 3 pods show READY: 1/1
  - This may take 1-2 minutes
  - If ImagePullBackOff, check image name and DockerHub

### Create Service
- [ ] Run: `kubectl apply -f kubernetes-demo-service.yaml`
- [ ] See message: "service/kubernetes-demo-service created"
- [ ] Run: `kubectl get services`
- [ ] Verify service appears
- [ ] Verify TYPE is LoadBalancer
- [ ] Verify PORT(S) shows 8003:xxxxx/TCP

### Verify Deployment
- [ ] Run: `kubectl get all`
- [ ] Should see:
  - 1 deployment
  - 1 replicaset
  - 3 pods (all Running)
  - 2 services (kubernetes and kubernetes-demo-service)

## 🌐 Access Application Checklist

### Open Application
- [ ] Open web browser
- [ ] Go to: `http://localhost:8003`
- [ ] Application homepage loads successfully
- [ ] See "Kubernetes Demo Application" title
- [ ] See Pod Name displayed
- [ ] See Request Count
- [ ] See Health Status: ✅ Healthy

### Test Endpoints
- [ ] Click "Check Health" button
- [ ] See JSON response with status: "healthy"
- [ ] Click browser back button
- [ ] Click "Pod Info" button
- [ ] See JSON with pod information
- [ ] Click browser back button

## 🧪 Testing Checklist

### Test 1: Self-Healing (Delete Pod)
- [ ] Open terminal
- [ ] Run: `kubectl get pods`
- [ ] Copy one pod name
- [ ] Run: `kubectl delete pod <pod-name>`
  - Replace <pod-name> with actual pod name
- [ ] Run: `kubectl get pods` immediately
- [ ] See one pod in Terminating state
- [ ] See one new pod in ContainerCreating state
- [ ] Wait a few seconds
- [ ] Run: `kubectl get pods` again
- [ ] Verify 3 pods are Running
- [ ] Refresh browser at localhost:8003
- [ ] Application still works

### Test 2: Container Crash
- [ ] Run: `kubectl get pods`
- [ ] Copy one pod name
- [ ] Run: `kubectl exec -it <pod-name> -- sh`
  - Replace <pod-name> with actual pod name
- [ ] You should be inside the pod (prompt changes)
- [ ] Run: `kill 1`
- [ ] Connection closes (you're kicked out)
- [ ] Run: `kubectl get pods`
- [ ] See RESTARTS count increased for that pod
- [ ] Pod STATUS is still Running
- [ ] Refresh browser at localhost:8003
- [ ] Application still works

### Test 3: Liveness Probe Failure
- [ ] Open browser: `http://localhost:8003`
- [ ] Click "Break Application" button
- [ ] See message: "Application is now BROKEN!"
- [ ] Click "Check health status" link
- [ ] See 500 error or unhealthy status
- [ ] Open terminal
- [ ] Run: `kubectl get pods -w`
  - This watches pods in real-time
- [ ] Wait 20-30 seconds
- [ ] See one pod restart (RESTARTS count increases)
- [ ] Press Ctrl+C to stop watching
- [ ] Refresh browser at localhost:8003
- [ ] Application is healthy again (auto-recovered)

### Test 4: Load Balancing
- [ ] Open browser: `http://localhost:8003`
- [ ] Note the Pod Name displayed
- [ ] Refresh the page multiple times (F5)
- [ ] Pod Name changes between refreshes
- [ ] This shows different pods handling requests
- [ ] Request Count increases with each refresh

## 📊 Monitoring Checklist

### View Logs
- [ ] Run: `kubectl get pods`
- [ ] Copy one pod name
- [ ] Run: `kubectl logs <pod-name>`
- [ ] See application logs
- [ ] See "Server is running on port 3000"

### Describe Resources
- [ ] Run: `kubectl describe deployment kubernetes-demo-app`
- [ ] See deployment details
- [ ] Run: `kubectl describe service kubernetes-demo-service`
- [ ] See service details
- [ ] Run: `kubectl describe pod <pod-name>`
- [ ] See pod details and events

### Scale Application
- [ ] Run: `kubectl scale deployment kubernetes-demo-app --replicas=5`
- [ ] Run: `kubectl get pods`
- [ ] See 5 pods (2 new ones creating)
- [ ] Wait for all to be Running
- [ ] Run: `kubectl scale deployment kubernetes-demo-app --replicas=3`
- [ ] Run: `kubectl get pods`
- [ ] See 2 pods terminating
- [ ] Back to 3 pods

## 🧹 Cleanup Checklist

### Remove Resources
- [ ] Run: `kubectl delete -f kubernetes-demo-service.yaml`
- [ ] See message: "service ... deleted"
- [ ] Run: `kubectl delete -f kubernetes-demo-deployment.yaml`
- [ ] See message: "deployment.apps ... deleted"
- [ ] Run: `kubectl get all`
- [ ] Only "kubernetes" service should remain
- [ ] Try accessing localhost:8003
- [ ] Should not work (connection refused)

## 🎓 Learning Verification

### Concepts Understood
- [ ] I understand what a Pod is
- [ ] I understand what a Deployment is
- [ ] I understand what a Service is
- [ ] I understand what a ReplicaSet does
- [ ] I understand how liveness probes work
- [ ] I understand how self-healing works
- [ ] I understand how load balancing works
- [ ] I can use basic kubectl commands

### Can You Answer These?
- [ ] What happens when you delete a pod?
- [ ] What happens when a container crashes?
- [ ] What happens when liveness probe fails?
- [ ] How does Kubernetes distribute traffic?
- [ ] Why do we need 3 replicas?
- [ ] What is the difference between a pod and a container?

## 📝 Documentation Review

- [ ] Read README.md
- [ ] Read QUICK-START.md
- [ ] Reviewed COMMANDS-CHEATSHEET.md
- [ ] Reviewed ARCHITECTURE.md
- [ ] Reviewed TROUBLESHOOTING.md

---

## ✨ Congratulations!

If you've checked all the boxes, you've successfully completed the Kubernetes learning exercise!

You now have hands-on experience with:
- Docker containerization
- Kubernetes deployments
- Self-healing systems
- Load balancing
- Health checks and probes
- kubectl command-line tool

Keep this project as a reference for future Kubernetes work!

