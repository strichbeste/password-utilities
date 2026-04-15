# Contributing to @strichbeste/password-utilities

Thank you for your interest in contributing! 🎉

## How to Contribute

### Reporting Bugs
Use the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md) to open an issue.

### Requesting Features
Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md) to suggest improvements.

### Submitting Pull Requests

1. **Fork** the repository
2. **Create a branch** for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** and ensure tests pass:
   ```bash
   npm test
   ```
4. **Commit** your changes with a meaningful message following [Conventional Commits](https://www.conventionalcommits.org/):
   ```bash
   git commit -m "feat: add hashPassword utility function"
   ```
5. **Push** to your fork and open a Pull Request using the [PR template](.github/PULL_REQUEST_TEMPLATE.md)

## Code Style

- Use `camelCase` for function and variable names
- Write JSDoc comments for all exported functions
- Write unit tests for every new function using Jest

## Development Setup

```bash
git clone https://github.com/strichbeste/password-utilities.git
cd password-utilities
npm install
npm test
```

## Commit Message Convention

| Prefix    | When to use                        |
|-----------|------------------------------------|
| `feat:`   | New feature                        |
| `fix:`    | Bug fix                            |
| `docs:`   | Documentation changes only         |
| `test:`   | Adding or updating tests           |
| `chore:`  | Maintenance, dependency updates    |
| `refactor:` | Code refactoring without logic change |
