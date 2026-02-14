# Contributing to AI DevOps Assistant

First off, thank you for considering contributing to AI DevOps Assistant! It's people like you that make this tool better for everyone.

## Code of Conduct

By participating in this project, you are expected to uphold our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if applicable**
- **Specify your environment** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any alternatives you've considered**

### Pull Requests

1. Fork the repository
2. Create a new branch from `main`:
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. Make your changes:
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation as needed

4. Commit your changes:
   ```bash
   git commit -m 'Add amazing feature'
   ```

5. Push to your fork:
   ```bash
   git push origin feature/amazing-feature
   ```

6. Open a Pull Request

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Supabase account

### Setup Steps

1. Clone your fork:
   ```bash
   git clone https://github.com/your-username/ai-devops-assistant.git
   cd ai-devops-assistant
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your Supabase credentials

4. Start development server:
   ```bash
   npm run dev
   ```

## Style Guide

### TypeScript

- Use TypeScript for all new files
- Prefer interfaces over types
- Use explicit return types for functions
- Avoid `any` type

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use meaningful prop names
- Export interfaces for component props

### CSS/Tailwind

- Use Tailwind utility classes
- Keep custom CSS minimal
- Follow mobile-first approach
- Use consistent spacing scale

### Git Commit Messages

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Keep first line under 72 characters
- Reference issues and pull requests

Examples:
```
Add Docker optimization recommendations
Fix deployment status not updating
Update README with installation steps
```

## Project Structure

```
src/
├── components/       # React components
├── lib/             # Utility functions and clients
├── App.tsx          # Main application
└── main.tsx         # Entry point
```

## Testing

Before submitting a pull request:

1. Run type checking:
   ```bash
   npm run typecheck
   ```

2. Run linting:
   ```bash
   npm run lint
   ```

3. Test the build:
   ```bash
   npm run build
   ```

## Documentation

- Update README.md if you change functionality
- Add JSDoc comments for complex functions
- Update API documentation for new endpoints
- Include code examples where helpful

## Community

- Join discussions on GitHub
- Help answer questions in issues
- Share your use cases and feedback

## Recognition

Contributors will be recognized in the project README. Your contributions, big or small, are valued and appreciated!

## Questions?

Feel free to open an issue with the "question" label, or reach out to the maintainer.

Thank you for contributing!