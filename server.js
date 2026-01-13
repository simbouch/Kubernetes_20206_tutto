const express = require('express');
const app = express();
const PORT = 3000;

// Variable to track application health status
let isHealthy = true;

// Counter for requests
let requestCount = 0;

// Home route
app.get('/', (req, res) => {
  requestCount++;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kubernetes Demo App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background-color: #f5f5f5;
        }
        .container {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 { color: #326ce5; }
        .info { 
          background-color: #e7f3ff;
          padding: 15px;
          border-radius: 5px;
          margin: 10px 0;
        }
        .button {
          display: inline-block;
          padding: 10px 20px;
          margin: 5px;
          background-color: #326ce5;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }
        .button:hover { background-color: #2558b3; }
        .danger { background-color: #dc3545; }
        .danger:hover { background-color: #c82333; }
        .success { background-color: #28a745; }
        .success:hover { background-color: #218838; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Kubernetes Demo Application</h1>
        <div class="info">
          <p><strong>Pod Name:</strong> ${process.env.HOSTNAME || 'localhost'}</p>
          <p><strong>Request Count:</strong> ${requestCount}</p>
          <p><strong>Health Status:</strong> ${isHealthy ? '✅ Healthy' : '❌ Unhealthy'}</p>
        </div>
        
        <h2>Available Endpoints:</h2>
        <div>
          <a href="/health" class="button success">Check Health</a>
          <a href="/break" class="button danger">Break Application</a>
          <a href="/info" class="button">Pod Info</a>
        </div>
        
        <h2>What is this?</h2>
        <p>This is a simple Node.js application designed to demonstrate Kubernetes features:</p>
        <ul>
          <li><strong>Liveness Probes:</strong> Kubernetes checks /health to ensure the app is running</li>
          <li><strong>Self-Healing:</strong> If the app becomes unhealthy, Kubernetes restarts it</li>
          <li><strong>Load Balancing:</strong> Multiple replicas distribute traffic</li>
        </ul>
      </div>
    </body>
    </html>
  `);
});

// Health check endpoint - used by Kubernetes liveness probe
app.get('/health', (req, res) => {
  if (isHealthy) {
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      pod: process.env.HOSTNAME || 'localhost'
    });
  } else {
    res.status(500).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      message: 'Application is in broken state',
      pod: process.env.HOSTNAME || 'localhost'
    });
  }
});

// Break endpoint - simulates application failure
app.get('/break', (req, res) => {
  isHealthy = false;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Application Broken</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background-color: #fff3cd;
        }
        .container {
          background-color: white;
          padding: 30px;
          border-radius: 10px;
          border: 3px solid #dc3545;
        }
        h1 { color: #dc3545; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>⚠️ Application is now BROKEN!</h1>
        <p>The health check will now return status 500.</p>
        <p>Kubernetes will detect this and restart the container automatically.</p>
        <p><a href="/health">Check health status</a></p>
        <p><a href="/">Go back home</a></p>
      </div>
    </body>
    </html>
  `);
});

// Info endpoint - shows pod information
app.get('/info', (req, res) => {
  res.json({
    pod: process.env.HOSTNAME || 'localhost',
    nodeVersion: process.version,
    platform: process.platform,
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    requestCount: requestCount,
    healthy: isHealthy
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📦 Pod name: ${process.env.HOSTNAME || 'localhost'}`);
  console.log(`✅ Health check available at /health`);
});

