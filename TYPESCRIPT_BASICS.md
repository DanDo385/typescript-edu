# 📘 TypeScript Basics - Quick Reference

A quick reference guide for TypeScript syntax and concepts. Use this as a cheat sheet while working through the projects.

## Table of Contents

- [Basic Types](#basic-types)
- [Type Annotations](#type-annotations)
- [Interfaces vs Type Aliases](#interfaces-vs-type-aliases)
- [Functions](#functions)
- [Generics](#generics)
- [Utility Types](#utility-types)
- [Type Guards](#type-guards)
- [CLI Commands](#cli-commands)

## Basic Types

### Primitive Types

```typescript
// Number (all numbers are floats in JavaScript/TypeScript)
let age: number = 25;
let price: number = 99.99;

// String
let name: string = "Alice";
let message: string = `Hello, ${name}`; // Template literals

// Boolean
let isActive: boolean = true;

// Null and Undefined
let nothing: null = null;
let notDefined: undefined = undefined;

// Symbol (unique identifiers)
let sym: symbol = Symbol("description");

// BigInt (for very large integers)
let bigNum: bigint = 9007199254740991n;
```

### Special Types

```typescript
// any - Disables type checking (avoid when possible)
let anything: any = 42;
anything = "string"; // No error
anything.nonExistent(); // No error (dangerous!)

// unknown - Type-safe alternative to any
let value: unknown = 42;
// value.toUpperCase(); // ❌ Error: Object is of type 'unknown'
if (typeof value === "string") {
    value.toUpperCase(); // ✅ OK: Type narrowed to string
}

// void - Absence of a return value
function logMessage(msg: string): void {
    console.log(msg);
    // No return statement
}

// never - Function that never returns
function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {}
}
```

### Arrays and Tuples

```typescript
// Arrays
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"]; // Generic syntax

// Tuples (fixed-length arrays with specific types)
let person: [string, number] = ["Alice", 25];
let rgb: [number, number, number] = [255, 0, 128];

// Read-only arrays
let readonlyNums: readonly number[] = [1, 2, 3];
// readonlyNums.push(4); // ❌ Error: Cannot modify readonly array
```

### Objects

```typescript
// Object type annotation
let user: { name: string; age: number } = {
    name: "Alice",
    age: 25
};

// Optional properties
let config: { host: string; port?: number } = {
    host: "localhost"
    // port is optional
};

// Index signatures (for dynamic properties)
let scores: { [studentName: string]: number } = {
    "Alice": 95,
    "Bob": 87
};
```

## Type Annotations

### When to Use Type Annotations

```typescript
// Type inference works (no annotation needed)
let count = 0; // Inferred as number
let message = "Hello"; // Inferred as string

// Type annotation needed (or recommended)
let numbers: number[] = []; // Empty array needs annotation
let callback: (x: number) => void; // Function type

// Function parameters always need annotations
function greet(name: string) {
    return `Hello, ${name}`;
}
```

### Union Types

```typescript
// Value can be one of multiple types
let id: string | number;
id = "abc123"; // ✅ OK
id = 42; // ✅ OK
// id = true; // ❌ Error

// Union of literal types
type Status = "pending" | "approved" | "rejected";
let orderStatus: Status = "pending";
```

### Intersection Types

```typescript
// Combine multiple types
type Person = { name: string };
type Employee = { employeeId: number };
type Staff = Person & Employee;

let employee: Staff = {
    name: "Alice",
    employeeId: 12345
};
```

### Literal Types

```typescript
// Exact value as type
let direction: "north" | "south" | "east" | "west";
direction = "north"; // ✅ OK
// direction = "up"; // ❌ Error

// Numeric literals
let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;

// Boolean literals (not very useful)
let isTrue: true = true;
```

## Interfaces vs Type Aliases

### Interfaces

```typescript
// Interface for object shape
interface User {
    id: number;
    name: string;
    email: string;
    age?: number; // Optional
}

// Extending interfaces
interface Admin extends User {
    permissions: string[];
}

// Interface merging (declaration merging)
interface User {
    createdAt: Date; // Adds to existing User interface
}
```

### Type Aliases

```typescript
// Type alias
type Point = {
    x: number;
    y: number;
};

// Type aliases can represent more than objects
type ID = string | number;
type Callback = (data: string) => void;

// Intersection types
type Shape = { color: string };
type Circle = Shape & { radius: number };

// Cannot be merged (unlike interfaces)
```

### When to Use Each

```typescript
// ✅ Use interfaces for:
// - Object shapes
// - Class contracts
// - When you need declaration merging
// - Public API definitions

// ✅ Use type aliases for:
// - Union types
// - Intersection types
// - Mapped types
// - Utility types
// - Complex type transformations
```

## Functions

### Function Type Annotations

```typescript
// Named function
function add(a: number, b: number): number {
    return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => {
    return a * b;
};

// Optional parameters
function greet(name: string, greeting?: string): string {
    return `${greeting || "Hello"}, ${name}`;
}

// Default parameters
function createUser(name: string, role: string = "user") {
    return { name, role };
}

// Rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((total, n) => total + n, 0);
}
```

### Function Types

```typescript
// Function type
type MathOperation = (a: number, b: number) => number;

const subtract: MathOperation = (a, b) => a - b;

// Callback type
type Callback<T> = (value: T) => void;

function processData<T>(data: T, callback: Callback<T>) {
    callback(data);
}
```

### Overload Signatures

```typescript
// Function overloads
function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
    return String(value);
}
```

## Generics

### Generic Functions

```typescript
// Generic function
function identity<T>(value: T): T {
    return value;
}

let num = identity<number>(42); // Explicit type
let str = identity("hello"); // Type inferred

// Generic with constraints
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

let user = { name: "Alice", age: 25 };
let name = getProperty(user, "name"); // Type: string
```

### Generic Interfaces

```typescript
// Generic interface
interface Box<T> {
    value: T;
}

let numberBox: Box<number> = { value: 42 };
let stringBox: Box<string> = { value: "hello" };

// Multiple type parameters
interface Pair<K, V> {
    key: K;
    value: V;
}

let pair: Pair<string, number> = {
    key: "age",
    value: 25
};
```

### Generic Classes

```typescript
// Generic class
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }
}

let numberStack = new Stack<number>();
numberStack.push(1);
```

## Utility Types

### Built-in Utility Types

```typescript
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

// Partial<T> - Makes all properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; age?: number; }

// Required<T> - Makes all properties required
type RequiredUser = Required<PartialUser>;

// Readonly<T> - Makes all properties readonly
type ReadonlyUser = Readonly<User>;

// Pick<T, K> - Select specific properties
type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string; }

// Omit<T, K> - Exclude specific properties
type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string; age: number; }

// Record<K, T> - Create object type with specific keys and values
type Roles = Record<"admin" | "user" | "guest", boolean>;
// { admin: boolean; user: boolean; guest: boolean; }

// Exclude<T, U> - Exclude types from union
type NonString = Exclude<string | number | boolean, string>;
// number | boolean

// Extract<T, U> - Extract types from union
type OnlyString = Extract<string | number | boolean, string>;
// string

// NonNullable<T> - Exclude null and undefined
type NonNull = NonNullable<string | null | undefined>;
// string

// ReturnType<T> - Get return type of function
function getUser() {
    return { name: "Alice", age: 25 };
}
type User2 = ReturnType<typeof getUser>;
// { name: string; age: number; }

// Parameters<T> - Get parameters of function
type AddParams = Parameters<typeof add>;
// [number, number]
```

## Type Guards

### Built-in Type Guards

```typescript
// typeof - for primitives
function processValue(value: string | number) {
    if (typeof value === "string") {
        return value.toUpperCase(); // Type: string
    } else {
        return value.toFixed(2); // Type: number
    }
}

// instanceof - for classes
class Dog {
    bark() { console.log("Woof!"); }
}
class Cat {
    meow() { console.log("Meow!"); }
}

function makeSound(animal: Dog | Cat) {
    if (animal instanceof Dog) {
        animal.bark(); // Type: Dog
    } else {
        animal.meow(); // Type: Cat
    }
}

// in - check property existence
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
    if ("swim" in animal) {
        animal.swim(); // Type: Fish
    } else {
        animal.fly(); // Type: Bird
    }
}
```

### Custom Type Guards

```typescript
// Type predicate (is)
function isString(value: unknown): value is string {
    return typeof value === "string";
}

function process(value: unknown) {
    if (isString(value)) {
        console.log(value.toUpperCase()); // Type: string
    }
}

// Discriminated unions
type Success = { status: "success"; data: string };
type Error = { status: "error"; message: string };
type Result = Success | Error;

function handleResult(result: Result) {
    if (result.status === "success") {
        console.log(result.data); // Type: Success
    } else {
        console.log(result.message); // Type: Error
    }
}
```

## CLI Commands

### TypeScript Compiler (tsc)

```bash
# Compile a single file
tsc file.ts

# Compile all files in project
tsc

# Watch mode (recompile on changes)
tsc --watch

# Type-check without emitting files
tsc --noEmit

# Initialize tsconfig.json
tsc --init

# Compile specific target
tsc --target ES2020

# Output to specific directory
tsc --outDir dist
```

### Running TypeScript

```bash
# Using ts-node (run TypeScript directly)
ts-node file.ts

# Using ts-node-dev (with auto-reload)
ts-node-dev file.ts

# Compile then run
tsc file.ts && node file.js
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- file.test.ts
```

### Package Management

```bash
# Install dependencies
npm install

# Install TypeScript
npm install -D typescript

# Install type definitions
npm install -D @types/node
npm install -D @types/express
npm install -D @types/react

# Add dependencies
npm install express zod

# Add dev dependencies
npm install -D jest ts-jest @types/jest
```

## Common Patterns

### Assertion Functions

```typescript
function assert(condition: unknown, message?: string): asserts condition {
    if (!condition) {
        throw new Error(message || "Assertion failed");
    }
}

function processValue(value: unknown) {
    assert(typeof value === "string", "Value must be a string");
    // TypeScript knows value is a string here
    console.log(value.toUpperCase());
}
```

### Exhaustiveness Checking

```typescript
type Shape = "circle" | "square" | "triangle";

function getArea(shape: Shape): number {
    switch (shape) {
        case "circle":
            return Math.PI * 10 * 10;
        case "square":
            return 10 * 10;
        case "triangle":
            return (10 * 10) / 2;
        default:
            const exhaustive: never = shape;
            throw new Error(`Unhandled shape: ${exhaustive}`);
    }
}
```

### Conditional Types

```typescript
// T extends U ? X : Y
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false

// Practical example
type Flatten<T> = T extends Array<infer U> ? U : T;

type Num = Flatten<number[]>; // number
type Str = Flatten<string>; // string
```

---

**Next**: Ready to start learning? Begin with [Project 01: Type System Fundamentals](01-type-system-fundamentals/README.md)!
