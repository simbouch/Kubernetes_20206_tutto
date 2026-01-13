# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Your Computer                             │
│                                                                   │
│  ┌────────────────┐                                              │
│  │   Web Browser  │                                              │
│  │                │                                              │
│  │ localhost:8003 │                                              │
│  └────────┬───────┘                                              │
│           │                                                       │
│           │ HTTP Request                                         │
│           ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │              Docker Desktop                                  ││
│  │                                                               ││
│  │  ┌─────────────────────────────────────────────────────────┐││
│  │  │           Kubernetes Cluster (Kind)                      │││
│  │  │                                                           │││
│  │  │  ┌──────────────────────────────────────────────────┐   │││
│  │  │  │  Service: kubernetes-demo-service                │   │││
│  │  │  │  Type: LoadBalancer                               │   │││
│  │  │  │  Port: 8003 → 3000                                │   │││
│  │  │  └──────────────┬───────────────────────────────────┘   │││
│  │  │                 │                                         │││
│  │  │                 │ Load Balances Traffic                  │││
│  │  │                 ▼                                         │││
│  │  │  ┌──────────────────────────────────────────────────┐   │││
│  │  │  │  Deployment: kubernetes-demo-app                 │   │││
│  │  │  │  Replicas: 3                                      │   │││
│  │  │  │                                                    │   │││
│  │  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐       │   │││
│  │  │  │  │  Pod 1   │  │  Pod 2   │  │  Pod 3   │       │   │││
│  │  │  │  │          │  │          │  │          │       │   │││
│  │  │  │  │ ┌──────┐ │  │ ┌──────┐ │  │ ┌──────┐ │       │   │││
│  │  │  │  │ │Node.js│ │  │ │Node.js│ │  │ │Node.js│ │       │   │││
│  │  │  │  │ │ App  │ │  │ │ App  │ │  │ │ App  │ │       │   │││
│  │  │  │  │ │:3000 │ │  │ │:3000 │ │  │ │:3000 │ │       │   │││
│  │  │  │  │ └──────┘ │  │ └──────┘ │  │ └──────┘ │       │   │││
│  │  │  │  │          │  │          │  │          │       │   │││
│  │  │  │  │ Liveness │  │ Liveness │  │ Liveness │       │   │││
│  │  │  │  │  Probe   │  │  Probe   │  │  Probe   │       │   │││
│  │  │  │  └──────────┘  └──────────┘  └──────────┘       │   │││
│  │  │  │                                                    │   │││
│  │  │  │  ReplicaSet ensures 3 pods are always running    │   │││
│  │  │  └──────────────────────────────────────────────────┘   │││
│  │  │                                                           │││
│  │  └───────────────────────────────────────────────────────────┘││
│  │                                                               ││
│  └───────────────────────────────────────────────────────────────┘│
│                                                                   │
└───────────────────────────────────────────────────────────────────┘

                              ▲
                              │
                              │ Pulls Image
                              │
                    ┌─────────┴─────────┐
                    │    DockerHub      │
                    │                   │
                    │  kubernetes-demo- │
                    │    app:latest     │
                    └───────────────────┘
```

## Component Breakdown

### 1. **Web Browser**
- You access the application via `http://localhost:8003`
- Sends HTTP requests to the Kubernetes service

### 2. **Kubernetes Service (LoadBalancer)**
- **Name**: `kubernetes-demo-service`
- **Type**: LoadBalancer
- **External Port**: 8003
- **Internal Port**: 3000
- **Function**: 
  - Exposes the application to the outside world
  - Distributes incoming traffic across all healthy pods
  - Provides a stable endpoint (even if pods change)

### 3. **Deployment**
- **Name**: `kubernetes-demo-app`
- **Replicas**: 3 pods
- **Function**:
  - Manages the desired state (3 pods running)
  - Handles rolling updates
  - Ensures pods are recreated if they fail

### 4. **ReplicaSet**
- Created automatically by the Deployment
- **Function**:
  - Monitors the number of running pods
  - Creates new pods if count drops below 3
  - Deletes excess pods if count exceeds 3

### 5. **Pods**
- **Count**: 3 (as specified in deployment)
- **Each Pod Contains**:
  - One container running Node.js application
  - Application listens on port 3000
  - Liveness probe checks `/health` endpoint every 5 seconds
  - Readiness probe checks if pod is ready to receive traffic

### 6. **Container**
- **Image**: `yourdockerhubusername/kubernetes-demo-app:latest`
- **Base**: Node.js 18 Alpine Linux
- **Application**: Express.js web server
- **Endpoints**:
  - `/` - Homepage
  - `/health` - Health check (used by probes)
  - `/break` - Simulates failure
  - `/info` - Pod information

### 7. **DockerHub**
- Container registry storing your Docker image
- Kubernetes pulls the image from here when creating pods

## Request Flow

```
User Browser
    │
    │ 1. HTTP GET http://localhost:8003
    ▼
LoadBalancer Service (Port 8003)
    │
    │ 2. Routes to one of the pods
    ▼
Pod (randomly selected)
    │
    │ 3. Container receives request on port 3000
    ▼
Node.js Application
    │
    │ 4. Processes request
    ▼
Response sent back to browser
```

## Liveness Probe Flow

```
Kubernetes Control Plane
    │
    │ Every 5 seconds
    ▼
HTTP GET /health on Pod
    │
    ├─── Status 200 (Healthy)
    │    │
    │    └─── Pod continues running
    │
    └─── Status 500 (Unhealthy)
         │
         │ After 3 consecutive failures
         ▼
    Container is killed and restarted
```

## Self-Healing Process

### Scenario 1: Pod Deleted
```
1. User deletes a pod
   └─> kubectl delete pod <pod-name>

2. ReplicaSet detects: "Only 2 pods running, need 3"

3. ReplicaSet creates a new pod

4. New pod starts and becomes ready

5. System back to 3 pods
```

### Scenario 2: Container Crash
```
1. Container process crashes (kill 1)

2. Kubernetes detects container exit

3. Kubernetes restarts the container in the same pod

4. Container starts fresh

5. Pod shows increased restart count
```

### Scenario 3: Liveness Probe Failure
```
1. User visits /break endpoint

2. Application sets isHealthy = false

3. /health endpoint returns 500

4. Liveness probe fails (1st time)

5. Liveness probe fails (2nd time)

6. Liveness probe fails (3rd time)

7. Kubernetes kills and restarts container

8. New container starts with isHealthy = true

9. Application is healthy again
```

## Key Kubernetes Concepts

### **Desired State vs Current State**
- **Desired State**: What you define in YAML (3 replicas)
- **Current State**: What's actually running
- **Kubernetes Job**: Continuously work to match current state to desired state

### **Labels and Selectors**
```yaml
# Deployment uses selector to find its pods
selector:
  matchLabels:
    app: kubernetes-demo

# Service uses selector to find pods to route traffic to
selector:
  app: kubernetes-demo

# Pods have matching labels
labels:
  app: kubernetes-demo
```

### **Resource Hierarchy**
```
Deployment
  └─> ReplicaSet
       └─> Pod 1
       └─> Pod 2
       └─> Pod 3
```

### **Probes**

**Liveness Probe**:
- "Is the application alive?"
- If fails → Restart container
- Used to detect deadlocks, infinite loops, etc.

**Readiness Probe**:
- "Is the application ready to serve traffic?"
- If fails → Remove from service endpoints (no traffic sent)
- Used during startup or when temporarily unable to serve

## Why This Architecture?

### **High Availability**
- 3 replicas mean if 1 or 2 fail, service continues
- No single point of failure

### **Load Distribution**
- Traffic spread across 3 pods
- Better performance and resource utilization

### **Self-Healing**
- Automatic recovery from failures
- No manual intervention needed

### **Rolling Updates**
- Can update application without downtime
- Pods updated one at a time

### **Scalability**
- Easy to scale up/down by changing replica count
- Can add auto-scaling based on CPU/memory

---

This architecture demonstrates core Kubernetes patterns used in production systems!

