# React + TypeScript + Vite

This project is a React application built with TypeScript, Vite, ESLint, and Prettier.

## Features

- ⚡️ [Vite](https://vitejs.dev/) - Fast build tool
- ⚛️ [React 19](https://react.dev/) - UI library
- 🔷 [TypeScript](https://www.typescriptlang.org/) - Type safety
- 📏 [ESLint](https://eslint.org/) - Linting with recommended TypeScript rules
- 💅 [Prettier](https://prettier.io/) - Code formatting

## Getting Started

### Install dependencies

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

### Build

Build for production:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Code Quality

### Linting

Check for linting errors:

```bash
npm run lint
```

Auto-fix linting errors:

```bash
npm run lint:fix
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

Check formatting:

```bash
npm run format:check
```

## ESLint Configuration

The project uses recommended TypeScript ESLint rules including:

- `@typescript-eslint/recommended-type-checked` - Recommended rules with type checking
- React Hooks rules for proper hooks usage
- Prettier integration to avoid conflicts

## Prettier Configuration

Prettier is configured with the following settings:

- No semicolons
- Single quotes
- Tab width: 2 spaces
- Trailing commas (ES5)
- Print width: 100 characters
- Arrow parens: avoid
- Line endings: LF
