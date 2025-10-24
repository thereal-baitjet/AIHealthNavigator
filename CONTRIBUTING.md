# Contributing to AI Health Navigator

Thank you for considering contributing to AI Health Navigator! This document provides guidelines and instructions for contributing to the project.

## 🤝 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Prioritize user safety and medical accuracy
- Follow best practices for healthcare applications

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/ai-health-navigator.git
   cd ai-health-navigator
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables** (see README.md)
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🌿 Branch Naming

Use descriptive branch names:
- `feature/add-symptom-categories` - New features
- `fix/provider-search-bug` - Bug fixes
- `docs/update-readme` - Documentation updates
- `refactor/simplify-api` - Code refactoring
- `test/add-e2e-tests` - Test additions

## 💻 Development Workflow

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**:
   - Write clean, readable code
   - Follow existing code style and patterns
   - Add TypeScript types for all new code
   - Update tests if needed

3. **Test your changes**:
   ```bash
   npm run test
   ```

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add new symptom category feature"
   ```

   Use conventional commit messages:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Test additions or changes
   - `chore:` - Maintenance tasks

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request** on GitHub

## 🎨 Code Style

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` types when possible
- Use Zod schemas for validation

### React Components
- Use functional components with hooks
- Keep components small and focused
- Use meaningful component and prop names
- Add data-testid attributes for testing

### File Organization
```
client/src/
  ├── components/     # Reusable UI components
  ├── pages/          # Page components
  ├── lib/            # Utility functions
  └── hooks/          # Custom React hooks

server/
  ├── lib/            # Server utilities
  └── routes.ts       # API routes

shared/
  └── schema.ts       # Shared types and schemas
```

## 🧪 Testing

- Write tests for new features
- Ensure existing tests pass
- Test on mobile devices
- Verify accessibility features

## 📝 Documentation

- Update README.md for significant changes
- Add JSDoc comments for complex functions
- Update API documentation if endpoints change
- Include examples in documentation

## 🔒 Security & Privacy

**Critical Guidelines:**

- ✅ **DO**:
  - Maintain stateless architecture
  - Validate all user inputs
  - Use environment variables for secrets
  - Include medical disclaimers
  - Ensure accessibility compliance

- ❌ **DON'T**:
  - Store user symptom data persistently
  - Create Protected Health Information (PHI)
  - Log sensitive medical information
  - Provide medical diagnoses
  - Remove safety warnings

## 🩺 Medical Content Guidelines

- Link only to credible medical sources
- Include appropriate disclaimers
- Never claim to diagnose conditions
- Emphasize the importance of professional medical care
- Direct emergencies to 911

## 📋 Pull Request Checklist

Before submitting a PR, ensure:

- [ ] Code follows project style guidelines
- [ ] TypeScript types are properly defined
- [ ] Tests pass (`npm run test`)
- [ ] No console errors or warnings
- [ ] Documentation is updated
- [ ] Medical disclaimers are maintained
- [ ] Accessibility features work correctly
- [ ] Mobile responsiveness is preserved
- [ ] Privacy-first architecture is maintained

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description**: Clear description of the bug
2. **Steps to Reproduce**: Detailed steps to recreate the issue
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Screenshots**: If applicable
6. **Environment**:
   - Browser and version
   - Device type (mobile/desktop)
   - Operating system

## 💡 Suggesting Features

We welcome feature suggestions! Please:

1. Check if the feature already exists or is planned
2. Describe the feature and its benefits
3. Explain how it aligns with the project goals
4. Consider privacy and medical accuracy implications

## 🏗️ Architecture Guidelines

### Frontend
- Use React Query for server state
- Use Wouter for routing
- Use Shadcn/ui components when possible
- Follow mobile-first design principles

### Backend
- Keep routes thin, logic in separate modules
- Use Zod for validation
- Return structured error messages
- Log errors appropriately (no sensitive data)

### Database (if adding features)
- Use Drizzle ORM
- Never store symptom data
- Only store non-PHI data
- Include proper migrations

## 📞 Questions?

If you have questions:
- Open a GitHub Discussion
- Check existing issues and PRs
- Review the README.md documentation

## 🙏 Thank You

Your contributions help make healthcare more accessible and affordable. Thank you for being part of this project!

---

**Remember: This is a healthcare application. Prioritize user safety, privacy, and medical accuracy in all contributions.**
