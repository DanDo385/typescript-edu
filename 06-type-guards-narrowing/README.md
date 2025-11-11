# Project 06: Type Guards & Narrowing ⭐⭐

> **Bridge compile-time types with runtime checks**

## 🎯 Learning Objectives

- Use built-in type guards (`typeof`, `instanceof`)
- Create custom type guards with `is` predicates
- Master discriminated unions
- Understand control flow analysis
- Use `never` for exhaustiveness checking

## 🤔 Why This Matters

Type guards are essential for working with:
- External API data (unknown structure)
- User input (validate before use)
- Union types (narrow to specific type)
- Error handling (discriminate error types)

## 📚 What You'll Learn

### Custom Type Guards
```typescript
function isUser(value: unknown): value is User {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        'name' in value
    );
}
```

### Discriminated Unions
```typescript
type Result<T> = 
    | { status: 'success'; data: T }
    | { status: 'error'; message: string };

function handleResult<T>(result: Result<T>) {
    if (result.status === 'success') {
        console.log(result.data); // TypeScript knows: success type
    } else {
        console.log(result.message); // TypeScript knows: error type
    }
}
```

## 🎯 What You'll Build

- Type-safe state machine
- Runtime data validator
- API response parser with type guards
- Form validation with discriminated unions

**Time Estimate**: 3-4 hours
**Difficulty**: ⭐⭐ Intermediate
