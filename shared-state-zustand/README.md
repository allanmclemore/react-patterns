# Shared State with Zustand

This example demonstrates a feature-driven React architecture using Zustand for state management. It showcases scalable project organization patterns and clean separation of concerns suitable for production applications.

## Overview

This example demonstrates a simple search application built with Fluent UI that allows users to search for multiple products by product ID. Product ID was used for search because the Fake Store API does not expose a way to search for products by name or description.

This project exemplifies modern React patterns and architectural approaches that promote maintainability and scalability:

### Key Patterns

- **Shared State Store** - Using Zustand to manage shared state accessible to views and their child components

- **Separation of Concerns** - Clear boundaries between different layers of the application architecture:
  - **[Handlers](./src/features/search/handlers/)** handle business logic and data fetching
  - **[Stores](./src/features/search/stores/)** manage state
  - **[Components](./src/features/search/components/)** use handlers for actions and stores for state

- **[Result Pattern](./src/shared/models/result.ts)** - A generic class wrapper for API operations that captures different states throughout the API call lifecycle, enabling declarative UI rendering based on the current state of async operations:
  - **[Result.Status](./src/shared/models/result.ts) - Loading**: Triggers a loading indicator in the UI while the API request is in progress
  - **[Result.Status](./src/shared/models/result.ts) - Error**: Triggers the search-results component to render an error message when the API call fails. The Result class contains a [ResultError](./src/shared/models/result.ts) object with an error message for UI display, plus error details and error object for application logging purposes
  - **[Result.Status](./src/shared/models/result.ts) - Success**: Enables the search-results component to render Result.Value in the data grid

### Feature-Based Architecture

The application is organized around features rather than technical layers. Each feature is self-contained with its own:

- **[Views](./src/features/search/views/)** - Top-level page components that compose the feature's UI
- **[Components](./src/features/search/components/)** - Reusable UI components used within views, organized by component name with their styles
- **[Handlers](./src/features/search/handlers/)** - Effect & Event handlers and data fetching functions
- **[Stores](./src/features/search/stores/)** - Zustand stores managing shared state accessible across views and components
- **[Models](./src/features/search/models/)** - TypeScript types and interfaces defining data structures

This structure keeps related code together, making it easier to understand, test, and maintain features independently.

### Project Structure

```
src/
├── features/
│   └── search/                    # Example feature
│       ├── views/
│       │   └── search-view/       # Top-level page view
│       ├── components/
│       │   ├── search-bar/        # Supporting components
│       │   ├── search-results/
│       │   └── search-tags/
│       ├── handlers/              # Effect & Event handlers and data fetching
│       ├── stores/                # Zustand state stores
│       └── models/                # TypeScript types/interfaces
└── shared/
    ├── components/                # Reusable components across features
    └── models/                    # Shared types across features
```

### Key Patterns

- **Zustand State Management** - Lightweight, hook-based state management without boilerplate
- **Co-location** - Components live with their styles (`.tsx` + `.scss`)
- **Type Safety** - TypeScript throughout for better developer experience
- **Separation of Concerns** - Clear boundaries between UI, state, and data fetching

## Tech Stack

- ⚛️ [React 19](https://react.dev/) - UI library
- 🐻 [Zustand](https://github.com/pmndrs/zustand) - State management
- 🎨 [Fluent UI](https://react.fluentui.dev/) - Microsoft's React component library

---

- 🔷 [TypeScript](https://www.typescriptlang.org/) - Type safety
- ⚡️ [Vite](https://vitejs.dev/) - Fast build tool
- 🎨 [SCSS](https://sass-lang.com/) - Styling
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
