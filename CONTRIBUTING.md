# Contributing to AI Style Transformer

Thank you for your interest in contributing to AI Style Transformer! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Be respectful, inclusive, and considerate of others. We aim to maintain a welcoming environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/OS information

### Suggesting Features

Feature suggestions are welcome! Please:
- Check if the feature already exists or is planned
- Clearly describe the feature and its use case
- Explain why it would be valuable
- Provide examples or mockups if possible

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/ai-style-transformer.git
   cd ai-style-transformer
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation as needed
   - Test your changes thoroughly

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: clear description of your changes"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes
   - Wait for review and address feedback

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow existing naming conventions
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks

### Component Structure

```typescript
import { useState } from 'react';
import { Icon } from 'lucide-react';

interface YourComponentProps {
  prop1: string;
  prop2?: number;
}

export function YourComponent({ prop1, prop2 }: YourComponentProps) {
  const [state, setState] = useState('');

  return (
    <div>
      {/* Component content */}
    </div>
  );
}
```

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow the existing color scheme
- Maintain responsive design
- Add smooth transitions for interactions
- Test on multiple screen sizes

### Database Changes

If adding database changes:
1. Create a new migration file
2. Include detailed comments
3. Add RLS policies
4. Update TypeScript types
5. Test thoroughly

### Testing

Before submitting:
- Test all functionality
- Check responsive design
- Verify browser compatibility
- Test with different data scenarios
- Check console for errors

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/         # Custom React hooks
├── lib/           # Third-party configurations
├── services/      # Business logic
├── types/         # TypeScript type definitions
└── App.tsx        # Main application
```

## Commit Message Guidelines

Use clear, descriptive commit messages:

- `Add: new feature or file`
- `Update: changes to existing functionality`
- `Fix: bug fix`
- `Refactor: code restructuring`
- `Style: formatting, styling`
- `Docs: documentation changes`
- `Test: adding or updating tests`

Examples:
- `Add: pirate style transformation`
- `Fix: copy button not working on mobile`
- `Update: improve transformation animation`
- `Refactor: extract transformation logic to service`

## Questions?

If you have questions:
- Check existing issues and discussions
- Review the README and documentation
- Open a new discussion on GitHub

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to AI Style Transformer!
