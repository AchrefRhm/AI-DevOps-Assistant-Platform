# Quick Start Guide

Get your AI DevOps Assistant up and running in under 5 minutes!

## Prerequisites

Before you begin, make sure you have:
- Node.js 18+ installed ([Download](https://nodejs.org/))
- A Supabase account ([Sign up free](https://supabase.com/))

## Step 1: Get the Code

```bash
git clone https://github.com/achrefrhouma/ai-devops-assistant.git
cd ai-devops-assistant
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including React, Supabase, and Tailwind CSS.

## Step 3: Set Up Supabase

### Create a New Project

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Click "New Project"
3. Fill in your project details
4. Wait for the project to be created (takes about 2 minutes)

### Get Your API Keys

1. In your Supabase project, go to Settings > API
2. Copy your:
   - Project URL
   - Anon (public) key

### Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Run Database Migrations

The database schema has already been set up through the Supabase migration system. All tables and security policies are in place!

## Step 4: Start the Application

```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Step 5: Create Your First Project

1. Click "Get Started Free" on the homepage
2. Enter your email address
3. Fill in your project details:
   - Project name (e.g., "my-web-app")
   - Description of your application
   - Tech stack (optional but recommended)
4. Click "Generate with AI"
5. Watch the magic happen!

## What You'll Get

After generation, you'll see:

- **Dockerfile**: Production-ready with multi-stage builds
- **Kubernetes Manifests**: Complete deployment configuration
  - Deployment with replica management
  - Service with load balancing
  - Ingress with SSL/TLS
  - HorizontalPodAutoscaler for auto-scaling
- **Optimization Suggestions**: AI-powered recommendations for:
  - Performance improvements
  - Security enhancements
  - Cost optimization
- **Deployment Dashboard**: Track your deployments and view statistics

## Next Steps

### Download Your Files

Click the "Download" button on any generated file to save it locally.

### Copy to Clipboard

Use the "Copy" button to quickly copy configurations to your clipboard.

### Apply to Your Project

1. Save the Dockerfile to your project root
2. Create a `k8s/` directory in your project
3. Save each Kubernetes manifest to the `k8s/` directory
4. Apply the manifests:
   ```bash
   kubectl apply -f k8s/
   ```

### Review Optimizations

Check the optimization suggestions in the dashboard and apply the ones that make sense for your project.

## Common Issues

### "Missing environment variables" error

Make sure your `.env` file exists and contains valid Supabase credentials.

### Can't connect to Supabase

1. Check that your Supabase project is active
2. Verify your API keys are correct
3. Make sure you're using the project URL, not the dashboard URL

### Build fails

Try deleting `node_modules` and reinstalling:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter
- `npm run typecheck` - Check TypeScript types

## Tips for Best Results

### Writing Good Descriptions

The more detailed your application description, the better the generated configurations:

**Good:**
> "A Node.js REST API using Express and PostgreSQL. The API handles user authentication with JWT tokens, processes image uploads, and serves data to a React frontend. It requires Redis for caching and uses environment variables for configuration."

**Not as good:**
> "A web app"

### Specifying Tech Stack

Always specify your tech stack when possible:
- Programming language and version
- Framework and version
- Database type
- Additional services (Redis, RabbitMQ, etc.)

### Example Projects

Try these example descriptions to see what the AI can do:

1. **Microservice API**
   ```
   A Python FastAPI microservice that processes payment transactions,
   connects to PostgreSQL for data storage, and uses Redis for session
   management. Requires environment variables for API keys.
   ```

2. **Full-Stack App**
   ```
   A React 18 frontend with Node.js backend using Express. MongoDB for
   database, Socket.io for real-time features, and AWS S3 for file storage.
   Needs JWT authentication and CORS configuration.
   ```

3. **Data Processing Service**
   ```
   A Go application that processes large CSV files, transforms data,
   and loads into PostgreSQL. Uses RabbitMQ for job queuing and requires
   significant memory for data processing.
   ```

## Support

Need help? Check out:

- [Full Documentation](README.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [GitHub Issues](https://github.com/achrefrhouma/ai-devops-assistant/issues)

## What's Next?

Once you're comfortable with the basics:

1. Explore the dashboard features
2. Try different application types
3. Compare generated configurations
4. Apply optimizations to your projects
5. Share your feedback!

---

**Ready to automate your DevOps? Let's go!**

Created by [Achref Rhouma](https://github.com/achrefrhouma)