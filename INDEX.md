# 🗺️ TypeScript 10x Mini-Projects - Navigation Guide

Quick navigation to all projects and resources in this repository.

## 📚 Documentation

- [Main README](README.md) - Start here for overview and philosophy
- [Project Summary](PROJECT_SUMMARY.md) - Track implementation progress
- [TypeScript Basics](TYPESCRIPT_BASICS.md) - Quick syntax reference
- [This Index](INDEX.md) - You are here!

## 🎯 Foundation Projects (1-6)

Master TypeScript's type system through progressive challenges.

### Project 01: Type System Fundamentals ⭐ (Beginner)

**Directory**: [01-type-system-fundamentals/](01-type-system-fundamentals/)

**Focus**: Core TypeScript types and type inference

**Key Concepts**:
- Primitive types vs JavaScript's dynamic types
- Type inference (let vs const)
- Union types, intersection types, literal types
- Type aliases vs interfaces
- `any` vs `unknown` (honest discussion)

**Files**:
- [README.md](01-type-system-fundamentals/README.md) - Learning objectives
- [lib.ts](01-type-system-fundamentals/lib.ts) - Your workspace (TODO stubs)
- [main.ts](01-type-system-fundamentals/main.ts) - Interactive demo
- [solution.ts](01-type-system-fundamentals/solution.ts) - Detailed solution (1000+ lines)
- [solution.test.ts](01-type-system-fundamentals/solution.test.ts) - Comprehensive tests

**What You'll Build**: Type-safe form validation system

---

### Project 02: Advanced Types ⭐⭐ (Intermediate)

**Directory**: [02-advanced-types/](02-advanced-types/)

**Focus**: TypeScript's type-level programming

**Key Concepts**:
- Mapped types (`Readonly<T>`, `Partial<T>`)
- Conditional types
- Template literal types
- Utility types deep dive
- `infer` keyword
- Distributive conditional types

**What You'll Build**: Type-safe API client with automatic type transformations

---

### Project 03: Generics & Constraints ⭐⭐ (Intermediate)

**Directory**: [03-generics-constraints/](03-generics-constraints/)

**Focus**: Reusable type-safe code

**Key Concepts**:
- Generic functions and classes
- Type constraints (`extends`)
- Multiple type parameters
- Default type parameters
- Generic constraints in practice
- Variance (covariance, contravariance)

**What You'll Build**: Generic data structures (Stack, Queue, Cache)

---

### Project 04: Decorators & Metadata ⭐⭐⭐ (Advanced)

**Directory**: [04-decorators-metadata/](04-decorators-metadata/)

**Focus**: TypeScript's meta-programming capabilities

**Key Concepts**:
- Class decorators
- Method decorators
- Property decorators
- Parameter decorators
- Decorator factories
- Metadata reflection
- How NestJS and TypeORM work

**What You'll Build**: Lightweight dependency injection container

---

### Project 05: Async Patterns ⭐⭐ (Intermediate)

**Directory**: [05-async-patterns/](05-async-patterns/)

**Focus**: Type-safe asynchronous programming

**Key Concepts**:
- Promises with proper typing
- Async/await error handling
- Promise combinators
- AsyncIterators and generators
- Callbacks vs Promises vs Observables
- Cancellation patterns
- Error types and union returns

**What You'll Build**: Type-safe async task queue with retry logic

---

### Project 06: Type Guards & Narrowing ⭐⭐ (Intermediate)

**Directory**: [06-type-guards-narrowing/](06-type-guards-narrowing/)

**Focus**: Runtime type safety

**Key Concepts**:
- `typeof` guards
- `instanceof` guards
- Custom type guards (`is` predicates)
- Discriminated unions
- Control flow analysis
- Assertion functions
- `never` type and exhaustiveness checking

**What You'll Build**: Type-safe state machine

---

## 🌍 Real-World Projects (7-10)

Apply your knowledge to production-ready applications.

### Project 07: Express API 🌐 ⭐⭐⭐ (Advanced)

**Directory**: [07-express-api/](07-express-api/)

**Focus**: Type-safe backend development

**Technologies**: Express, Zod, TypeScript

**Key Concepts**:
- Express with TypeScript
- Request/Response typing
- Middleware typing
- Error handling patterns
- DTO validation (Zod)
- OpenAPI/Swagger integration

**What You'll Build**: RESTful API with user authentication and CRUD operations

**API Endpoints**:
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/auth/login` - User login

---

### Project 08: React + TypeScript ⚛️ ⭐⭐⭐ (Advanced)

**Directory**: [08-react-typescript/](08-react-typescript/)

**Focus**: Type-safe frontend development

**Technologies**: React, TypeScript

**Key Concepts**:
- Component prop types
- Generic components
- Event handler typing
- Hooks with TypeScript (`useState`, `useEffect`, `useContext`)
- Context API typing
- Children type patterns
- Refs and forwarding

**What You'll Build**: Todo application with:
- Generic reusable list component
- Form validation
- Type-safe context for state management
- Custom hooks

---

### Project 09: Node.js Automation 🤖 ⭐⭐ (Intermediate)

**Directory**: [09-nodejs-automation/](09-nodejs-automation/)

**Focus**: Type-safe build tools and scripts

**Technologies**: Node.js, Commander (CLI), fs/promises

**Key Concepts**:
- File system operations with types
- CLI argument parsing (Commander)
- Child process typing
- Stream processing
- Configuration management
- Error handling patterns

**What You'll Build**: CLI tool for:
- File backup automation
- Log file analysis
- Directory cleanup
- Configurable with JSON/YAML

---

### Project 10: GraphQL + TypeScript 📊 ⭐⭐⭐⭐ (Expert)

**Directory**: [10-graphql-types/](10-graphql-types/)

**Focus**: End-to-end type-safe API layer

**Technologies**: GraphQL, Type-GraphQL, GraphQL Code Generator

**Key Concepts**:
- Schema-first vs code-first
- Code generation (GraphQL Code Generator)
- Resolver typing
- Type-safe queries
- Fragments and unions
- Error handling
- N+1 problem and DataLoader

**What You'll Build**: Blog platform GraphQL API with:
- Posts, comments, users
- Pagination
- Filtering and sorting
- Type-safe client queries
- Automatic type generation

---

## 🎓 Learning Paths

### Path 1: Complete Beginner to TypeScript

1. Read [TypeScript Basics](TYPESCRIPT_BASICS.md)
2. Project 01: Type System Fundamentals ⭐
3. Project 02: Advanced Types ⭐⭐
4. Project 05: Async Patterns ⭐⭐
5. Project 07: Express API ⭐⭐⭐

### Path 2: Frontend Developer

1. Project 01: Type System Fundamentals ⭐
2. Project 03: Generics & Constraints ⭐⭐
6. Project 06: Type Guards & Narrowing ⭐⭐
4. Project 08: React + TypeScript ⭐⭐⭐

### Path 3: Backend Developer

1. Project 01: Type System Fundamentals ⭐
2. Project 05: Async Patterns ⭐⭐
3. Project 06: Type Guards & Narrowing ⭐⭐
4. Project 07: Express API ⭐⭐⭐
5. Project 10: GraphQL + TypeScript ⭐⭐⭐⭐

### Path 4: Full-Stack Developer

Complete all projects in order (1-10)

### Path 5: Framework Developer / Advanced

1. Project 02: Advanced Types ⭐⭐
2. Project 03: Generics & Constraints ⭐⭐
3. Project 04: Decorators & Metadata ⭐⭐⭐
4. Project 10: GraphQL + TypeScript ⭐⭐⭐⭐

---

## 🔧 Configuration Files

- [package.json](package.json) - Dependencies and scripts
- [tsconfig.json](tsconfig.json) - TypeScript configuration
- [jest.config.js](jest.config.js) - Testing setup
- [.gitignore](.gitignore) - Git ignore patterns

---

## 📊 Project Statistics

| Category | Count |
|----------|-------|
| Total Projects | 10 |
| Foundation Projects | 6 |
| Real-World Projects | 4 |
| Difficulty Levels | 4 (Beginner → Expert) |
| Total Estimated Learning Time | 40-60 hours |

---

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Type-check all files
npm run type-check

# Build project
npm run build

# Run specific project demo
cd 01-type-system-fundamentals
ts-node main.ts

# Run specific project tests
npm test 01-type-system-fundamentals
```

---

## 🎯 Completion Checklist

Track your progress through the projects:

- [ ] Project 01: Type System Fundamentals
- [ ] Project 02: Advanced Types
- [ ] Project 03: Generics & Constraints
- [ ] Project 04: Decorators & Metadata
- [ ] Project 05: Async Patterns
- [ ] Project 06: Type Guards & Narrowing
- [ ] Project 07: Express API
- [ ] Project 08: React + TypeScript
- [ ] Project 09: Node.js Automation
- [ ] Project 10: GraphQL + TypeScript

---

## 📖 Additional Resources

### Official Documentation
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

### Community
- [TypeScript Discord](https://discord.gg/typescript)
- [TypeScript GitHub](https://github.com/microsoft/TypeScript)
- [Stack Overflow - TypeScript Tag](https://stackoverflow.com/questions/tagged/typescript)

### Tools
- [TypeScript Playground](https://www.typescriptlang.org/play) - Try TypeScript online
- [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) - Type definitions repository

---

**Ready to start?** Begin with [Project 01: Type System Fundamentals](01-type-system-fundamentals/README.md)!
