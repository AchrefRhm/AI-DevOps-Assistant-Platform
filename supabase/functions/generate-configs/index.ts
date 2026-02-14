import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ProjectData {
  name: string;
  description: string;
  tech_stack: string[];
}

function generateDockerfile(projectData: ProjectData): string {
  const hasNode = projectData.tech_stack.some(t =>
    t.toLowerCase().includes('node') ||
    t.toLowerCase().includes('react') ||
    t.toLowerCase().includes('express')
  );

  const hasPython = projectData.tech_stack.some(t =>
    t.toLowerCase().includes('python') ||
    t.toLowerCase().includes('django') ||
    t.toLowerCase().includes('flask')
  );

  if (hasNode) {
    return `# Multi-stage build for ${projectData.name}
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy built assets from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Create non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001
USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD node healthcheck.js

# Start application
CMD ["node", "dist/index.js"]`;
  }

  if (hasPython) {
    return `# Multi-stage build for ${projectData.name}
FROM python:3.11-slim AS builder

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \\
    gcc \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY requirements.txt .

# Install Python dependencies
RUN pip install --user --no-cache-dir -r requirements.txt

# Production stage
FROM python:3.11-slim

WORKDIR /app

# Copy Python dependencies from builder
COPY --from=builder /root/.local /root/.local

# Copy application code
COPY . .

# Make sure scripts in .local are usable
ENV PATH=/root/.local/bin:$PATH

# Create non-root user
RUN useradd -m -u 1001 appuser && chown -R appuser:appuser /app
USER appuser

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD python healthcheck.py || exit 1

# Start application
CMD ["python", "app.py"]`;
  }

  return `# Generic Dockerfile for ${projectData.name}
FROM alpine:latest

WORKDIR /app

# Copy application files
COPY . .

# Install dependencies
RUN apk add --no-cache bash curl

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:8080/health || exit 1

# Start application
CMD ["./start.sh"]`;
}

function generateKubernetesManifests(projectData: ProjectData) {
  const appName = projectData.name.toLowerCase().replace(/[^a-z0-9-]/g, '-');

  const deployment = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ${appName}
  labels:
    app: ${appName}
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ${appName}
  template:
    metadata:
      labels:
        app: ${appName}
    spec:
      containers:
      - name: ${appName}
        image: ${appName}:latest
        ports:
        - containerPort: 3000
          name: http
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
      affinity:
        podAntiAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
          - weight: 100
            podAffinityTerm:
              labelSelector:
                matchExpressions:
                - key: app
                  operator: In
                  values:
                  - ${appName}
              topologyKey: kubernetes.io/hostname`;

  const service = `apiVersion: v1
kind: Service
metadata:
  name: ${appName}
  labels:
    app: ${appName}
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 3000
    protocol: TCP
    name: http
  selector:
    app: ${appName}`;

  const ingress = `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: ${appName}
  annotations:
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - ${appName}.example.com
    secretName: ${appName}-tls
  rules:
  - host: ${appName}.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: ${appName}
            port:
              number: 80`;

  const hpa = `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ${appName}
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ${appName}
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80`;

  return [
    { type: 'Deployment', content: deployment },
    { type: 'Service', content: service },
    { type: 'Ingress', content: ingress },
    { type: 'HorizontalPodAutoscaler', content: hpa },
  ];
}

function generateOptimizations(projectData: ProjectData) {
  return [
    {
      category: 'security',
      title: 'Enable Container Security Scanning',
      description: 'Implement automated vulnerability scanning for your container images using tools like Trivy or Clair. This will help identify security issues before deployment.',
      priority: 'high',
    },
    {
      category: 'performance',
      title: 'Implement Redis Caching Layer',
      description: 'Add Redis as a caching layer to reduce database load and improve response times. This can reduce API latency by up to 70%.',
      priority: 'medium',
    },
    {
      category: 'cost',
      title: 'Optimize Resource Requests',
      description: 'Current resource requests might be oversized. Monitor actual usage and adjust limits to reduce cloud costs by approximately 30%.',
      priority: 'medium',
    },
    {
      category: 'security',
      title: 'Implement Network Policies',
      description: 'Add Kubernetes Network Policies to restrict pod-to-pod communication and enhance security posture.',
      priority: 'critical',
    },
    {
      category: 'performance',
      title: 'Enable HTTP/2 and Compression',
      description: 'Configure your ingress controller to use HTTP/2 and enable gzip compression for improved performance.',
      priority: 'low',
    },
  ];
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const projectData: ProjectData = await req.json();

    const dockerfile = generateDockerfile(projectData);
    const k8sManifests = generateKubernetesManifests(projectData);
    const optimizations = generateOptimizations(projectData);

    const response = {
      success: true,
      dockerfile,
      k8sManifests,
      optimizations,
    };

    return new Response(JSON.stringify(response), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});