# Project 02: Advanced Types ⭐⭐

> **Master TypeScript's powerful type-level programming capabilities**

## 🎯 Learning Objectives

By completing this project, you will:

1. **Master Mapped Types**: Transform object types programmatically using type-level operations
2. **Understand Conditional Types**: Implement type-level logic with conditional type expressions
3. **Use Template Literal Types**: Manipulate string types at the type level
4. **Leverage Built-in Utility Types**: Apply TypeScript's powerful utility types (`Partial`, `Required`, `Pick`, `Omit`, etc.)
5. **Learn the `infer` Keyword**: Extract types from other types dynamically
6. **Implement Distributive Types**: Understand how union types distribute over conditional types
7. **Build Recursive Types**: Create types that reference themselves
8. **Apply Type Manipulation in Practice**: Use advanced types to build type-safe, flexible APIs

## 🤔 Why This Matters

Advanced types are TypeScript's **true superpower**. They enable:

- **Type-safe transformations**: Transform API responses, form state, validation rules
- **Zero runtime overhead**: All type manipulation happens at compile time
- **Framework-level patterns**: How libraries like React, Redux, and TanStack Query work
- **Self-documenting code**: Types that express complex constraints without comments
- **Impossible states impossible**: Make invalid states unrepresentable at the type level

### The Problem

Without advanced types, you end up with:

```typescript
// Duplicated type definitions
interface User {
    id: number;
    name: string;
    email: string;
}

interface UserUpdate {
    id?: number;      // Manual duplication
    name?: string;    // Error-prone
    email?: string;   // Hard to maintain
}

interface UserPreview {
    id: number;       // More duplication
    name: string;     // Gets out of sync
}
```

### The Solution

With advanced types:

```typescript
interface User {
    id: number;
    name: string;
    email: string;
}

// Derived automatically - never out of sync!
type UserUpdate = Partial<User>;
type UserPreview = Pick<User, 'id' | 'name'>;
type UserRequired = Required<User>;
type UserReadonly = Readonly<User>;
```

**Result**: Type definitions that are DRY (Don't Repeat Yourself), maintainable, and always in sync.

## 📚 Prerequisites

### Knowledge
- **Project 01 completed**: Type system fundamentals
- **Understanding of generics**: Basic generic functions and interfaces
- **Familiarity with type aliases**: `type` keyword usage

### Tools
- TypeScript 4.1+ (for template literal types)
- Same setup as Project 01

## 🗺️ Concepts Covered

### 1. Mapped Types

Transform every property in an object type:

```typescript
// Make all properties optional
type Partial<T> = {
    [P in keyof T]?: T[P];
};

// Make all properties readonly
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};
```

**Real-world usage**:
- Form state (all fields optional before submission)
- Immutable state (Redux, Immer patterns)
- API responses (partial updates)

### 2. Conditional Types

Type-level if/else statements:

```typescript
// If T extends U, return X, else return Y
type ConditionalType<T, U, X, Y> = T extends U ? X : Y;

// Practical example: Extract return type
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
```

**Real-world usage**:
- Extracting types from functions
- Type-safe API clients
- Generic form builders

### 3. Template Literal Types

Manipulate string types:

```typescript
type Greeting = `Hello, ${string}!`;
type EventName = `on${Capitalize<string>}`;

// Practical: CSS-in-JS
type CSSProperty = `${string}${'px' | 'em' | 'rem' | '%'}`;
```

**Real-world usage**:
- Event handler naming
- CSS-in-JS libraries
- API endpoint construction
- Route definitions

### 4. The `infer` Keyword

Extract types from other types:

```typescript
// Extract function return type
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// Extract array element type
type GetElementType<T> = T extends (infer U)[] ? U : never;

// Extract Promise resolved type
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
```

**Real-world usage**:
- Unwrapping Promise types
- Extracting component prop types
- Generic type utilities

### 5. Distributive Conditional Types

Conditional types distribute over union types:

```typescript
type ToArray<T> = T extends any ? T[] : never;

// Distributes over union:
type Result = ToArray<string | number>;
// Result: string[] | number[] (not (string | number)[])
```

**Real-world usage**:
- Union type transformations
- Filtering union types
- Exhaustive type checking

### 6. Recursive Types

Types that reference themselves:

```typescript
type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object
        ? DeepReadonly<T[P]>
        : T[P];
};
```

**Real-world usage**:
- Deep immutability
- Tree structures
- Nested form validation
- JSON schema types

### 7. Built-in Utility Types

TypeScript provides many utility types:

- **`Partial<T>`**: All properties optional
- **`Required<T>`**: All properties required
- **`Readonly<T>`**: All properties readonly
- **`Pick<T, K>`**: Select specific properties
- **`Omit<T, K>`**: Exclude specific properties
- **`Record<K, T>`**: Create object type with specific keys
- **`Exclude<T, U>`**: Remove types from union
- **`Extract<T, U>`**: Extract types from union
- **`NonNullable<T>`**: Remove null/undefined
- **`ReturnType<T>`**: Extract function return type
- **`Parameters<T>`**: Extract function parameters

## 🎯 What You'll Build

A **type-safe form builder system** demonstrating:

- ✅ Mapped types for form state management
- ✅ Conditional types for validation rules
- ✅ Template literal types for event handlers
- ✅ Utility types for form transformations
- ✅ Recursive types for nested forms
- ✅ Type inference for automatic type extraction

### Example Usage

```typescript
// Define your form schema
interface UserForm {
    name: string;
    email: string;
    age: number;
    settings: {
        theme: 'light' | 'dark';
        notifications: boolean;
    };
}

// Automatic type transformations
type FormState = FormState<UserForm>;
// All fields optional: { name?: string; email?: string; ... }

type FormErrors = FormErrors<UserForm>;
// Error messages: { name?: string; email?: string; ... }

type FormValidators = FormValidators<UserForm>;
// Validator functions: { name?: (val: string) => boolean; ... }

// Use the type-safe form builder
const form = createForm<UserForm>({
    initialValues: { name: '', email: '', age: 0, settings: { theme: 'light', notifications: true } },
    validators: {
        name: (value) => value.length > 0,
        email: (value) => value.includes('@')
    }
});
```

## 🚀 How to Complete This Project

### Step 1: Read This README
Understand the concepts and why they matter.

### Step 2: Try `lib.ts` Yourself (Recommended)
Attempt to implement the exercises before viewing the solution.

### Step 3: Run the Interactive Demo
```bash
cd 02-advanced-types
ts-node main.ts
```

### Step 4: Study `solution.ts`
Read the **1200+ lines** of extreme documentation:
- Module-level documentation
- Every type explained with examples
- Line-by-line inline comments
- Performance implications
- Multi-language comparisons

### Step 5: Run the Tests
```bash
npm test 02-advanced-types
```

### Step 6: Experiment
- Create your own mapped types
- Build custom utility types
- Try recursive type definitions
- See where the type system has limits

## 🌍 Comparison with Other Languages

### TypeScript's Type-Level Programming

```typescript
// Transform types programmatically
type Partial<T> = {
    [P in keyof T]?: T[P];
};
```

**Capabilities**:
- Full Turing-complete type system
- Zero runtime cost
- Compile-time validation

### Python's Type System

```python
from typing import TypedDict, Optional

class User(TypedDict):
    name: str
    email: str

# Cannot derive types automatically
class UserUpdate(TypedDict):
    name: Optional[str]  # Must manually duplicate
    email: Optional[str]
```

**Limitations**:
- No mapped types
- No conditional types
- Runtime validation required

### Rust's Type System

```rust
// Can use macros for code generation
#[derive(Clone, Debug)]
struct User {
    name: String,
    email: String,
}

// But no type-level transformations like TypeScript
```

**Difference**:
- Compile-time safety (similar)
- Trait-based polymorphism (different paradigm)
- No mapped types (use macros instead)

### C++'s Templates

```cpp
// Template metaprogramming is possible but verbose
template<typename T>
struct RemoveConst {
    typedef T type;
};

template<typename T>
struct RemoveConst<const T> {
    typedef T type;
};
```

**Comparison**:
- Turing-complete (similar capability)
- Much more verbose
- Harder to read and maintain

**TypeScript's Sweet Spot**: Powerful type-level programming with readable, maintainable syntax.

## ⚡ Performance Characteristics

### Compile Time
- **Simple mapped types**: 1-5ms
- **Complex conditional types**: 10-50ms
- **Deeply recursive types**: 100-500ms (can hit recursion limits)
- **This project**: ~50-100ms for type checking

### Runtime Cost
- **Type transformations**: ZERO (erased)
- **Generated JavaScript**: Identical to untyped code
- **Utility types**: ZERO overhead

### Compile-Time Limits
TypeScript has safety limits:
- **Recursion depth**: ~50 levels (configurable)
- **Union size**: ~100,000 members
- **Type instantiation depth**: ~50 levels

### When Advanced Types Slow Down Compilation
- ⚠️ Very deep recursion (nested object transformation)
- ⚠️ Large union types (100+ members)
- ⚠️ Complex conditional type resolution

**Best Practice**: Keep types simple when possible. Advanced types are powerful but can slow compilation.

## 🎓 Common Mistakes to Avoid

1. **Over-engineering types**: Don't use advanced types when simple ones work
2. **Deep recursion**: Can hit TypeScript's recursion limits
3. **Confusing `extends`**: In conditional types, it means "is assignable to", not inheritance
4. **Forgetting distributivity**: Conditional types distribute over unions
5. **Ignoring `never`**: Use `never` to represent impossible types
6. **Not using built-ins**: Reinventing `Partial`, `Pick`, etc.

## 📖 Additional Resources

- [TypeScript Handbook - Advanced Types](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)
- [TypeScript Deep Dive - Advanced Types](https://basarat.gitbook.io/typescript/type-system)
- [Type Challenges](https://github.com/type-challenges/type-challenges) - Practice advanced types

## ✅ Validation Checklist

Before moving to Project 03, ensure you can:

- [ ] Explain what mapped types do and when to use them
- [ ] Write conditional types with `extends` and ternary syntax
- [ ] Use template literal types for string manipulation
- [ ] Apply built-in utility types appropriately
- [ ] Understand the `infer` keyword and its use cases
- [ ] Explain how distributive conditional types work
- [ ] Implement recursive types (with awareness of limits)
- [ ] Know when advanced types are overkill

## 🎯 Next Steps

Once you've mastered advanced types:

1. ✅ Complete the exercises in `lib.ts`
2. ✅ Run and understand all tests
3. ✅ Build your own utility types
4. ➡️ Move to [Project 03: Generics & Constraints](../03-generics-constraints/README.md)

---

**Remember**: Advanced types are powerful, but power comes with complexity. Use them when they make your code safer and more maintainable, not just because you can.

**Time Estimate**: 4-6 hours for complete understanding

**Difficulty**: ⭐⭐ Intermediate (requires solid grasp of Project 01)
