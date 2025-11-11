# Project 04: Decorators & Metadata ⭐⭐⭐

> **Master TypeScript's meta-programming capabilities with decorators**

## 🎯 Learning Objectives

- Understand class, method, property, and parameter decorators
- Build decorator factories
- Use reflect-metadata for runtime type information
- Learn how NestJS and TypeORM use decorators
- Apply decorators for cross-cutting concerns

## 🤔 Why This Matters

Decorators power many popular TypeScript frameworks:
- **NestJS**: Routing, dependency injection
- **TypeORM**: Database entity mapping
- **Angular**: Components, services, modules
- **MobX**: Observable state management

## 📚 What You'll Learn

### Class Decorators
```typescript
@Component
class MyComponent { }
```

### Method Decorators
```typescript
class API {
    @Get('/users')
    getUsers() { }
}
```

### Property Decorators
```typescript
class User {
    @Column()
    name: string;
}
```

## 🎯 What You'll Build

- Lightweight dependency injection container
- Route decorator system (like NestJS)
- Validation decorator library
- Logging/performance decorators

**Time Estimate**: 4-6 hours
**Difficulty**: ⭐⭐⭐ Advanced (requires understanding of Projects 01-03)