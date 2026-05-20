# Contributing to RoadMate

Thank you for your interest in contributing to RoadMate! We welcome contributions from the community.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Examples of behavior that contributes to creating a positive environment:**

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Examples of unacceptable behavior:**

- The use of sexualized language or imagery
- Trolling, insulting/derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without explicit permission
- Other conduct which could reasonably be considered inappropriate

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm
- Git
- Firebase account
- Google AI API key

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:

```bash
git clone https://github.com/YOUR_USERNAME/roadmate.git
cd roadmate
```

3. Add the upstream repository:

```bash
git remote add upstream https://github.com/AadityaHande/roadmate.git
```

4. Install dependencies:

```bash
npm install
```

5. Create `.env.local` file:

```bash
cp .env.example .env.local
```

Add your Firebase and Google AI credentials.

6. Run the development server:

```bash
npm run dev
```

## Development Process

### Branching Strategy

We use Git Flow:

- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Urgent production fixes

### Creating a Feature Branch

```bash
git checkout develop
git pull upstream develop
git checkout -b feature/your-feature-name
```

### Keeping Your Branch Updated

```bash
git checkout develop
git pull upstream develop
git checkout feature/your-feature-name
git rebase develop
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Define proper types for all functions and components
- Avoid `any` type; use `unknown` if type is truly unknown

```typescript
// ✅ Good
function addVehicle(vehicle: Vehicle): Promise<string> {
  return addDoc(collection(db, 'vehicles'), vehicle);
}

// ❌ Bad
function addVehicle(vehicle: any): any {
  return addDoc(collection(db, 'vehicles'), vehicle);
}
```

### React Components

- Use functional components with hooks
- Extract reusable logic into custom hooks
- Keep components small and focused
- Use proper prop types

```typescript
// ✅ Good
interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function VehicleCard({ vehicle, onEdit, onDelete }: VehicleCardProps) {
  // Component logic
}

// ❌ Bad
export function VehicleCard(props: any) {
  // Component logic
}
```

### File Structure

```
src/
├── app/                    # Next.js pages
├── components/
│   ├── common/            # Shared components
│   └── ui/                # UI library components
├── contexts/              # React contexts
├── hooks/                 # Custom hooks
├── lib/                   # Utilities and helpers
└── types/                 # TypeScript type definitions
```

### Naming Conventions

- **Components**: PascalCase - `VehicleCard.tsx`
- **Hooks**: camelCase with `use` prefix - `useAuth.ts`
- **Utilities**: camelCase - `formatDate.ts`
- **Constants**: UPPER_SNAKE_CASE - `API_BASE_URL`
- **Types/Interfaces**: PascalCase - `Vehicle`, `UserProfile`

### Code Style

- Use 2 spaces for indentation
- Maximum line length: 100 characters
- Use single quotes for strings
- Add trailing commas in multi-line objects/arrays
- Use semicolons

```typescript
// ✅ Good
const vehicle: Vehicle = {
  name: 'Honda Civic',
  type: '4W',
  model: 'LX',
};

// ❌ Bad
const vehicle: Vehicle = {
  name: "Honda Civic",
  type: "4W",
  model: "LX"
}
```

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(vehicles): add edit vehicle functionality

- Added edit button to vehicle card
- Created edit vehicle dialog
- Integrated with Firestore update

Closes #123
```

```
fix(auth): resolve Google sign-in redirect issue

Fixed an issue where users were not redirected to dashboard after
Google sign-in due to missing await keyword.

Fixes #456
```

### Commit Guidelines

- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor to..." not "moves cursor to...")
- Limit first line to 72 characters
- Reference issues and pull requests

## Pull Request Process

### Before Submitting

1. **Update your branch**:

```bash
git checkout develop
git pull upstream develop
git checkout your-feature-branch
git rebase develop
```

2. **Run tests**:

```bash
npm test
npm run lint
npm run typecheck
```

3. **Update documentation** if needed

### Submitting a Pull Request

1. **Push your branch**:

```bash
git push origin your-feature-branch
```

2. **Create PR on GitHub** with:
   - Clear title and description
   - Reference to related issues
   - Screenshots for UI changes
   - List of changes made

3. **PR Template**:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
- [ ] Added tests
- [ ] All tests pass
- [ ] UI changes tested on multiple screen sizes

## Screenshots (if applicable)

## Related Issues
Closes #123
```

### Code Review Process

- All PRs require at least one approval
- Address review comments promptly
- Keep PR focused on single feature/fix
- Rebase and squash commits before merge

## Testing

### Unit Tests

```typescript
// Example test
import { render, screen } from '@testing-library/react';
import { VehicleCard } from './VehicleCard';

describe('VehicleCard', () => {
  it('renders vehicle name', () => {
    const vehicle = {
      id: 'v1',
      name: 'Honda Civic',
      // ... other props
    };
    
    render(<VehicleCard vehicle={vehicle} />);
    expect(screen.getByText('Honda Civic')).toBeInTheDocument();
  });
});
```

### Integration Tests

Test component interactions and API calls.

### E2E Tests

Use Cypress or Playwright for end-to-end tests.

## Documentation

### Code Comments

```typescript
/**
 * Adds a new vehicle to the user's account.
 * 
 * @param userId - The ID of the authenticated user
 * @param vehicle - Vehicle data without ID
 * @returns Promise resolving to the new vehicle ID
 * @throws Error if user is not authenticated or data is invalid
 */
export async function addVehicle(
  userId: string,
  vehicle: Omit<Vehicle, 'id'>
): Promise<string> {
  // Implementation
}
```

### README Updates

Update README.md when:
- Adding new features
- Changing setup process
- Modifying scripts
- Updating dependencies

### API Documentation

Update API.md when:
- Adding new endpoints
- Changing request/response formats
- Modifying authentication

## Questions?

- **Email**: contribute@roadmate.com
- **Discord**: https://discord.gg/roadmate
- **Discussions**: GitHub Discussions tab

## Recognition

Contributors will be recognized in:
- README.md Contributors section
- Release notes
- Project website (coming soon)

Thank you for contributing to RoadMate! 🚗✨
