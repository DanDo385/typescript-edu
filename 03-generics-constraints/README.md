# Project 03: Generics & Constraints ⭐⭐

> **Write reusable, type-safe code with TypeScript's generic system**

## 🎯 Learning Objectives

- Master generic functions, classes, and interfaces
- Use type constraints with `extends` keyword
- Implement multiple type parameters
- Understand generic defaults
- Apply variance (covariance and contravariance)
- Build reusable data structures with type safety

## 🤔 Why This Matters

Generics enable you to write DRY (Don't Repeat Yourself) code that works with multiple types while maintaining full type safety. This is crucial for:

- **Building libraries** (React, Lodash, RxJS all use generics heavily)
- **Reusable components** (generic React components, form builders)
- **Type-safe data structures** (Stack, Queue, LinkedList)
- **Framework development** (dependency injection, ORM systems)

**Real-world impact**: Without generics, you'd need to write separate Stack implementations for numbers, strings, objects, etc. With generics, one implementation works for all types safely.

## 📚 What You'll Learn

### Generic Functions
```typescript
function identity<T>(value: T): T {
    return value;
}

const num = identity(42);      // Type: number
const str = identity("hello"); // Type: string
```

### Generic Constraints
```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
```

### Generic Classes
```typescript
class Stack<T> {
    private items: T[] = [];
    push(item: T): void { this.items.push(item); }
    pop(): T | undefined { return this.items.pop(); }
}
```

## 🎯 What You'll Build

- Generic Stack and Queue data structures
- Type-safe API client with generics
- Generic form validator
- Reusable sorting algorithms with constraints

**Time Estimate**: 3-5 hours
**Difficulty**: ⭐⭐ Intermediate