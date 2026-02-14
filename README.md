# AI DevOps Assistant Platform

<div align="center">

![AI DevOps Assistant](https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1200)

**Transform your application descriptions into production-ready Docker containers and Kubernetes manifests with the power of AI**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?logo=supabase)](https://supabase.io/)
[![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF?logo=vite)](https://vitejs.dev/)

</div>

---

## Overview

**AI DevOps Assistant** is a cutting-edge platform that revolutionizes the way developers approach DevOps tasks. Simply describe your application, and watch as our intelligent AI generates optimized Dockerfiles, complete Kubernetes manifests, and provides actionable optimization recommendations.

No DevOps expertise required. No manual configuration. Just pure automation.

### Key Features

- **Automated Dockerfile Generation**: Describe your app, get production-ready Dockerfiles instantly
- **Kubernetes Manifest Creation**: Complete K8s configurations including Deployments, Services, Ingress, and HPA
- **Smart Error Analysis**: AI-powered error explanation and debugging assistance
- **Optimization Insights**: Get recommendations for performance, security, and cost improvements
- **Interactive Dashboard**: Real-time deployment tracking with beautiful visualizations
- **Code Editor Interface**: Built-in syntax highlighting with copy and download functionality
- **Project Management**: Track multiple projects with version control
- **Beautiful UI/UX**: Stunning animations and transitions for an immersive experience

---

## Tech Stack

This project leverages modern, production-grade technologies:

### Frontend
- **React 18.3.1** - Modern UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend & Infrastructure
- **Supabase** - PostgreSQL database with built-in authentication
- **Edge Functions** - Serverless functions for AI processing
- **Row Level Security (RLS)** - Enterprise-grade data security

### AI & Automation
- Custom AI integration for configuration generation
- Smart optimization algorithms
- Error analysis and debugging assistance

---

## Architecture

### Database Schema

The platform uses a comprehensive relational database structure:

```
projects
├── id (UUID)
├── user_id (UUID) → auth.users
├── name (TEXT)
├── description (TEXT)
├── tech_stack (JSONB)
├── status (TEXT)
└── timestamps

dockerfiles
├── id (UUID)
├── project_id (UUID) → projects
├── content (TEXT)
├── version (INTEGER)
└── ai_suggestions (JSONB)

kubernetes_manifests
├── id (UUID)
├── project_id (UUID) → projects
├── manifest_type (TEXT)
├── content (TEXT)
└── version (INTEGER)

deployments
├── id (UUID)
├── project_id (UUID) → projects
├── status (TEXT)
├── environment (TEXT)
├── error_message (TEXT)
└── logs (TEXT)

optimizations
├── id (UUID)
├── project_id (UUID) → projects
├── category (TEXT)
├── title (TEXT)
├── description (TEXT)
├── priority (TEXT)
└── applied (BOOLEAN)
```

### Security Architecture

- **Row Level Security (RLS)** enabled on all tables
- Users can only access their own data
- Authenticated-only access with JWT tokens
- Secure API endpoints with automatic token validation

---

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works great!)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-devops-assistant.git
   cd ai-devops-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

   Get these values from your Supabase project dashboard at `https://app.supabase.com/project/YOUR_PROJECT/settings/api`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173` and start creating!

---

## Usage Guide

### Creating Your First Project

1. **Click "Get Started Free"** on the homepage
2. **Enter your email** to create an account (demo mode available)
3. **Describe your application**
   - Project name
   - Detailed description
   - Tech stack (optional)
4. **Watch the AI work** as it generates your configurations
5. **View your dashboard** with generated files and insights

### Understanding Generated Files

#### Dockerfile
- Multi-stage builds for optimized images
- Security best practices included
- Health checks configured
- Non-root user setup

#### Kubernetes Manifests
- **Deployment**: Replica management with anti-affinity rules
- **Service**: Load balancer configuration
- **Ingress**: SSL/TLS with Let's Encrypt
- **HPA**: Auto-scaling based on CPU and memory

### Optimization Insights

The AI analyzes your configuration and provides:
- **Performance**: Caching strategies, resource optimization
- **Security**: Vulnerability scanning, network policies
- **Cost**: Resource right-sizing, efficiency improvements

---

## Features in Detail

### Beautiful Animations

The platform includes stunning animations and micro-interactions:
- Smooth page transitions
- Floating elements with parallax effects
- Gradient animations on hero section
- Loading states with skeleton screens
- Interactive hover effects
- Pulse animations for active elements

### Code Editor

Professional code editor with:
- Syntax highlighting for Dockerfile and YAML
- Line numbers
- Copy to clipboard functionality
- Download individual files
- Multiple file tabs

### Deployment Dashboard

Track your deployments with:
- Real-time status updates
- Success/failure statistics
- Deployment history timeline
- Environment-specific logs
- Error messages with AI explanations

---

## Project Structure

```
ai-devops-assistant/
├── src/
│   ├── components/
│   │   ├── Hero.tsx                 # Landing page hero section
│   │   ├── ProjectForm.tsx          # Project creation form
│   │   ├── AIGeneration.tsx         # AI generation progress
│   │   ├── Dashboard.tsx            # Main dashboard
│   │   ├── CodeEditor.tsx           # Code display component
│   │   └── LoadingSpinner.tsx       # Loading state
│   ├── lib/
│   │   └── supabase.ts              # Supabase client & types
│   ├── App.tsx                      # Main application component
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
├── supabase/
│   └── functions/
│       └── generate-configs/        # Edge function for AI
├── public/                          # Static assets
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript configuration
├── tailwind.config.js               # Tailwind configuration
├── vite.config.ts                   # Vite configuration
└── README.md                        # You are here!
```

---

## API Reference

### Edge Functions

#### POST `/functions/v1/generate-configs`

Generates Docker and Kubernetes configurations based on project description.

**Request Body:**
```json
{
  "name": "my-app",
  "description": "A Node.js web application with React frontend",
  "tech_stack": ["Node.js", "React", "PostgreSQL"]
}
```

**Response:**
```json
{
  "success": true,
  "dockerfile": "...",
  "k8sManifests": [
    { "type": "Deployment", "content": "..." },
    { "type": "Service", "content": "..." },
    { "type": "Ingress", "content": "..." },
    { "type": "HorizontalPodAutoscaler", "content": "..." }
  ],
  "optimizations": [
    {
      "category": "security",
      "title": "...",
      "description": "...",
      "priority": "high"
    }
  ]
}
```

---

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Adding New Features

1. Create new components in `src/components/`
2. Update database schema via Supabase migrations
3. Add API endpoints as Edge Functions
4. Update types in `src/lib/supabase.ts`

---

## Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables

Don't forget to set your environment variables in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## Contributing

We welcome contributions! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Keep commits atomic and well-described

---

## Roadmap

### Coming Soon

- [ ] GitHub Actions integration for CI/CD
- [ ] Multi-cloud deployment support (AWS, GCP, Azure)
- [ ] Real-time collaboration on projects
- [ ] Docker Compose generation
- [ ] Terraform configuration export
- [ ] Advanced security scanning
- [ ] Cost estimation calculator
- [ ] Team workspace management
- [ ] API for programmatic access
- [ ] VS Code extension

---

## Credits

**Created with passion by [Achref Rhouma](https://github.com/achrefrhouma)**

This project was built to make DevOps accessible to everyone, regardless of their infrastructure knowledge. Special thanks to the open-source community for the amazing tools that made this possible.

### Special Thanks

- React team for the incredible UI library
- Supabase team for the amazing backend platform
- Tailwind CSS team for the utility-first framework
- Lucide for the beautiful icons
- Vite team for the blazing-fast build tool

---

## License

**MIT License**

Copyright (c) 2024 Achref Rhouma

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

**THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.**

---

## Support

### Get Help

- **Documentation**: You're reading it!
- **Issues**: [GitHub Issues](https://github.com/achrefrhouma/ai-devops-assistant/issues)
- **Discussions**: [GitHub Discussions](https://github.com/achrefrhouma/ai-devops-assistant/discussions)
- **Email**: achref.rhouma@example.com

### Star the Project

If you find this project helpful, please consider giving it a star on GitHub! It helps others discover the project and motivates continued development.

---

## Acknowledgments

This project stands on the shoulders of giants. Thank you to all the developers who created and maintain the tools and libraries used in this project.

**Built with love and code.**

---

<div align="center">

Made with ❤️ by [Achref Rhouma](https://github.com/achrefrhouma)

[⬆ Back to Top](#ai-devops-assistant-platform)

</div>