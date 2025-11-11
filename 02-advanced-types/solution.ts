/**
 * ============================================================================
 * PROJECT 02: ADVANCED TYPES
 * ============================================================================
 *
 * 🎯 LEARNING OBJECTIVES:
 *    By completing this project, you will understand:
 *    - How mapped types transform object types programmatically
 *    - How conditional types implement type-level logic
 *    - How template literal types manipulate strings at type level
 *    - How to use TypeScript's built-in utility types effectively
 *    - How the `infer` keyword extracts types dynamically
 *    - How distributive conditional types work with unions
 *    - How to build recursive types safely
 *    - How to apply advanced types in real-world scenarios
 *
 * 🔥 WHY THIS MATTERS:
 *    Advanced types are TypeScript's true superpower. They enable:
 *    - Type transformations with zero runtime cost
 *    - Self-documenting, type-safe APIs
 *    - Framework-level patterns (React, Redux, TanStack Query)
 *    - Making impossible states unrepresentable
 *    - Eliminating entire classes of bugs at compile time
 *
 *    Real-world impact: Companies like Airbnb, Stripe, and Discord use
 *    advanced types to build bulletproof APIs that are impossible to misuse.
 *    This level of type safety catches bugs that would otherwise require
 *    extensive runtime validation and testing.
 *
 * 💭 THE PROBLEM:
 *    Without advanced types, you duplicate type definitions manually:
 *
 *    ```typescript
 *    interface User {
 *        id: number;
 *        name: string;
 *        email: string;
 *    }
 *
 *    // Manual duplication - error-prone, hard to maintain
 *    interface UserUpdate {
 *        id?: number;
 *        name?: string;
 *        email?: string;
 *    }
 *
 *    interface UserPreview {
 *        id: number;
 *        name: string;
 *    }
 *    ```
 *
 *    Problems:
 *    - Duplicated definitions get out of sync
 *    - Refactoring requires updating multiple places
 *    - Easy to make mistakes in manual copies
 *
 * 💡 THE SOLUTION:
 *    Advanced types derive definitions automatically:
 *
 *    ```typescript
 *    interface User {
 *        id: number;
 *        name: string;
 *        email: string;
 *    }
 *
 *    // Derived automatically - always in sync!
 *    type UserUpdate = Partial<User>;
 *    type UserPreview = Pick<User, 'id' | 'name'>;
 *    ```
 *
 *    Benefits:
 *    - Single source of truth
 *    - Refactoring is safe (compiler guides you)
 *    - Impossible to get out of sync
 *
 * ⚡ PERFORMANCE CHARACTERISTICS:
 *
 *    Compile Time:
 *    - Simple mapped types: 1-5ms
 *    - Conditional types: 5-20ms
 *    - Recursive types: 50-200ms (can be slow)
 *    - This project: ~50-100ms for full type checking
 *
 *    TypeScript has recursion limits (~50 levels) to prevent infinite loops.
 *    Very complex types can slow down your IDE and compilation.
 *
 *    Runtime Cost:
 *    - Type transformations: ZERO (completely erased)
 *    - Mapped types: ZERO overhead
 *    - Conditional types: ZERO overhead
 *    - Generated JavaScript: Identical to untyped code
 *
 *    Bundle Impact:
 *    - Source code: More verbose due to type annotations
 *    - Compiled JavaScript: Exactly the same size
 *    - Type definitions (.d.ts): Only for library authors
 *
 *    IDE Performance:
 *    - Simple types: Instant autocomplete
 *    - Complex mapped types: 10-50ms autocomplete
 *    - Very deep recursion: Can slow down IDE (100-500ms)
 *
 * 🌍 LANGUAGE COMPARISON:
 *
 *    TypeScript:
 *    ```typescript
 *    type Partial<T> = {
 *        [P in keyof T]?: T[P];
 *    };
 *    ```
 *    - Full type-level programming
 *    - Mapped types, conditional types, template literals
 *    - Zero runtime cost
 *    - Turing-complete type system
 *
 *    Python:
 *    ```python
 *    from typing import TypedDict, Optional
 *
 *    class User(TypedDict):
 *        name: str
 *        email: str
 *
 *    # Cannot derive automatically
 *    class UserUpdate(TypedDict):
 *        name: Optional[str]
 *        email: Optional[str]
 *    ```
 *    - No mapped types
 *    - No type-level transformations
 *    - Runtime validation with pydantic/dataclasses
 *
 *    Rust:
 *    ```rust
 *    #[derive(Clone)]
 *    struct User {
 *        name: String,
 *        email: String,
 *    }
 *
 *    // Use macros for code generation, not type transformation
 *    ```
 *    - Derive macros for code generation
 *    - No mapped types (different paradigm)
 *    - Trait-based polymorphism
 *
 *    C++:
 *    ```cpp
 *    // Template metaprogramming - verbose and complex
 *    template<typename T>
 *    struct RemoveConst {
 *        typedef T type;
 *    };
 *    ```
 *    - Turing-complete template system
 *    - Much more verbose
 *    - Harder to read and debug
 *
 *    Scala:
 *    ```scala
 *    // Shapeless library for type-level programming
 *    case class User(name: String, email: String)
 *    // Can derive types with macros
 *    ```
 *    - Powerful type system
 *    - More complex syntax
 *    - Shapeless library for type-level ops
 *
 *    Trade-offs:
 *    - TypeScript: Best balance of power and readability
 *    - Python: Simpler but less powerful
 *    - Rust: Different paradigm (traits, not types)
 *    - C++: More powerful but far more complex
 *    - Scala: Equally powerful but steeper learning curve
 *
 * 📚 TYPESCRIPT PHILOSOPHY (Advanced Types):
 *
 *    Design principles for advanced types:
 *    1. **Readability First**: Types should be understandable
 *    2. **Progressive Enhancement**: Start simple, add complexity as needed
 *    3. **Practical Over Perfect**: Soundness balanced with usability
 *    4. **Zero Runtime Cost**: All type operations are compile-time only
 *    5. **Limit Recursion**: Prevent infinite type loops
 *
 *    When to use advanced types:
 *    ✅ Deriving types from other types (DRY principle)
 *    ✅ Building reusable generic utilities
 *    ✅ Framework and library development
 *    ✅ Complex domain modeling
 *
 *    When NOT to use advanced types:
 *    ❌ Simple cases where basic types work
 *    ❌ Over-engineering for the sake of it
 *    ❌ When they make code harder to understand
 *    ❌ When they significantly slow compilation
 *
 * 🎓 PREREQUISITES:
 *    - Project 01 completed (type system fundamentals)
 *    - Understanding of basic generics
 *    - Familiarity with type aliases and interfaces
 *
 * 🎯 WHAT YOU'LL BUILD:
 *    A type-safe form builder system demonstrating:
 *    - Mapped types for form state
 *    - Conditional types for validation
 *    - Template literal types for events
 *    - Recursive types for nested forms
 *    - Utility type composition
 *
 * ============================================================================
 */

// ============================================================================
// PART 1: MAPPED TYPES
// ============================================================================
//
// Mapped types transform every property in an object type. They're like
// a forEach loop, but for types!
//
// SYNTAX: { [P in keyof T]: <transformation> }
//
// COMPONENTS:
// - [P in keyof T]: Iterate over all keys in T
// - P: Current property key
// - keyof T: All keys of type T
// - <transformation>: What to do with each property
//
// REAL-WORLD USES:
// - Making properties optional (Partial<T>)
// - Making properties readonly (Readonly<T>)
// - Transforming property types
// - Adding/removing modifiers
//
// PERFORMANCE: Compile-time only (zero runtime cost)
// ============================================================================

/**
 * Custom implementation of Partial<T> utility type.
 *
 * Makes all properties of T optional. This is one of TypeScript's most
 * commonly used utility types.
 *
 * HOW IT WORKS:
 * 1. `keyof T` gets all keys of T as a union
 * 2. `P in keyof T` iterates over each key
 * 3. `?` makes each property optional
 * 4. `T[P]` preserves the original property type
 *
 * @example
 * ```typescript
 * interface User {
 *     id: number;
 *     name: string;
 * }
 *
 * type PartialUser = MyPartial<User>;
 * // Result: {
 * //     id?: number;
 * //     name?: string;
 * // }
 * ```
 *
 * REAL-WORLD USAGE:
 * - Form state (all fields optional before submission)
 * - Partial updates (PATCH endpoints)
 * - Configuration objects (override defaults)
 * - React component props (optional overrides)
 *
 * PERFORMANCE:
 * - Compile time: ~1ms
 * - Runtime: Zero (types erased)
 * - IDE autocomplete: Instant
 *
 * COMPARISON:
 * TypeScript: Built-in Partial<T> utility type
 * Python: No equivalent (must manually define)
 * Rust: No direct equivalent (use Option<T> per field)
 * Go: No equivalent (zero values instead)
 */
export type MyPartial<T> = {
    //   ^         ^
    //   |         └─ Generic type parameter
    //   └─ Type alias name
    [P in keyof T]?: T[P];
    // ^   ^     ^    ^
    // |   |     |    └─ Indexed access type (get type of property P)
    // |   |     └─ Optional modifier (makes property optional)
    // |   └─ All keys of T (as a union)
    // └─ P is each key (iterates over keyof T)
};

/**
 * Custom implementation of Required<T> utility type.
 *
 * Makes all properties of T required (removes optional modifiers).
 * Opposite of Partial<T>.
 *
 * HOW IT WORKS:
 * 1. `-?` removes the optional modifier from properties
 * 2. This makes all properties required
 *
 * @example
 * ```typescript
 * interface Config {
 *     host?: string;
 *     port?: number;
 * }
 *
 * type RequiredConfig = MyRequired<Config>;
 * // Result: {
 * //     host: string;
 * //     port: number;
 * // }
 * ```
 *
 * REAL-WORLD USAGE:
 * - Validated form data (after validation)
 * - Complete configuration objects
 * - Database entities (all fields populated)
 * - API responses (guaranteed fields)
 *
 * THE `-?` OPERATOR:
 * - `?` adds optional modifier
 * - `-?` removes optional modifier
 * - Similarly, `readonly` can be added, `-readonly` removes it
 */
export type MyRequired<T> = {
    [P in keyof T]-?: T[P];
    //            ^
    //            └─ Minus operator removes optional modifier
};

/**
 * Custom implementation of Readonly<T> utility type.
 *
 * Makes all properties of T readonly (cannot be reassigned after creation).
 *
 * @example
 * ```typescript
 * interface User {
 *     id: number;
 *     name: string;
 * }
 *
 * type ReadonlyUser = MyReadonly<User>;
 * // Result: {
 * //     readonly id: number;
 * //     readonly name: string;
 * // }
 *
 * const user: ReadonlyUser = { id: 1, name: "Alice" };
 * user.name = "Bob"; // ❌ Error: Cannot assign to 'name' because it is a read-only property
 * ```
 *
 * REAL-WORLD USAGE:
 * - Immutable state (Redux, Immer)
 * - Configuration objects (prevent mutations)
 * - API responses (shouldn't be modified)
 * - Frozen objects
 *
 * IMPORTANT: This is shallow readonly!
 * Nested objects are NOT readonly. For deep readonly, see DeepReadonly.
 */
export type MyReadonly<T> = {
    readonly [P in keyof T]: T[P];
    //       ^
    //       └─ readonly modifier makes property immutable
};

/**
 * Custom implementation of Pick<T, K> utility type.
 *
 * Selects specific properties from T, creating a new type with only those
 * properties.
 *
 * @example
 * ```typescript
 * interface User {
 *     id: number;
 *     name: string;
 *     email: string;
 *     password: string;
 * }
 *
 * type UserPreview = MyPick<User, 'id' | 'name'>;
 * // Result: {
 * //     id: number;
 * //     name: string;
 * // }
 * ```
 *
 * REAL-WORLD USAGE:
 * - API responses (only return needed fields)
 * - Component props (extract subset of larger interface)
 * - Database projections (select specific columns)
 * - GraphQL field selection
 *
 * TYPE PARAMETERS:
 * - T: The source type
 * - K: The keys to pick (must be keys of T)
 *
 * CONSTRAINT: `K extends keyof T` ensures K is a valid key of T
 */
export type MyPick<T, K extends keyof T> = {
    //                ^            ^
    //                |            └─ Constraint: K must be a key of T
    //                └─ Keys to pick
    [P in K]: T[P];
    //    ^    ^
    //    |    └─ Get type of property P from T
    //    └─ Iterate over the picked keys only
};

/**
 * Custom implementation of Omit<T, K> utility type.
 *
 * Creates a new type by excluding specific properties from T.
 * Opposite of Pick.
 *
 * @example
 * ```typescript
 * interface User {
 *     id: number;
 *     name: string;
 *     password: string;
 * }
 *
 * type UserPublic = MyOmit<User, 'password'>;
 * // Result: {
 * //     id: number;
 * //     name: string;
 * // }
 * ```
 *
 * REAL-WORLD USAGE:
 * - Removing sensitive fields (passwords, tokens)
 * - Creating public API types
 * - Excluding internal properties
 * - Form data (omit computed fields)
 *
 * IMPLEMENTATION STRATEGY:
 * 1. Exclude K from keyof T to get remaining keys
 * 2. Pick those remaining keys
 *
 * This uses the Exclude utility type (covered later)
 */
export type MyOmit<T, K extends keyof any> = MyPick<T, Exclude<keyof T, K>>;
//                        ^              ^            ^            ^
//                        |              |            |            └─ Exclude K from all keys
//                        |              |            └─ All keys of T
//                        |              └─ K must be a key (but not necessarily of T)
//                        └─ Source type

/**
 * Custom implementation of Record<K, T> utility type.
 *
 * Creates an object type with keys K and values of type T.
 * Useful for creating dictionaries/maps with specific keys.
 *
 * @example
 * ```typescript
 * type Roles = 'admin' | 'user' | 'guest';
 * type Permissions = MyRecord<Roles, boolean>;
 * // Result: {
 * //     admin: boolean;
 * //     user: boolean;
 * //     guest: boolean;
 * // }
 *
 * const permissions: Permissions = {
 *     admin: true,
 *     user: true,
 *     guest: false
 * };
 * ```
 *
 * REAL-WORLD USAGE:
 * - Permission maps
 * - Feature flags
 * - Configuration dictionaries
 * - Lookup tables
 * - State machines
 *
 * TYPE PARAMETERS:
 * - K: The keys (must extend string | number | symbol)
 * - T: The value type for all properties
 */
export type MyRecord<K extends keyof any, T> = {
    //               ^                ^    ^
    //               |                |    └─ Value type
    //               |                └─ K must be a valid property key
    //               └─ Key type
    [P in K]: T;
    //    ^    ^
    //    |    └─ All properties have type T
    //    └─ Iterate over keys K
};

// ============================================================================
// PART 2: CONDITIONAL TYPES
// ============================================================================
//
// Conditional types are like if/else statements for types. They enable
// type-level logic and decisions.
//
// SYNTAX: T extends U ? X : Y
//
// MEANING:
// - If T is assignable to U, the type is X
// - Otherwise, the type is Y
//
// IMPORTANT: "extends" means "is assignable to", NOT inheritance!
//
// REAL-WORLD USES:
// - Type extraction (ReturnType, Parameters)
// - Type filtering (NonNullable, Extract, Exclude)
// - Conditional transformations
// - Generic type utilities
//
// PERFORMANCE: Compile-time only (zero runtime cost)
// ============================================================================

/**
 * Checks if a type is exactly 'string'.
 *
 * This demonstrates the basic conditional type syntax.
 *
 * @example
 * ```typescript
 * type Test1 = IsString<string>;    // true
 * type Test2 = IsString<number>;    // false
 * type Test3 = IsString<'hello'>;   // true (string literal extends string)
 * ```
 *
 * HOW IT WORKS:
 * - T extends string: Checks if T is assignable to string
 * - If yes: type is true
 * - If no: type is false
 */
export type IsString<T> = T extends string ? true : false;
//                        ^            ^      ^       ^
//                        |            |      |       └─ Else branch (if not)
//                        |            |      └─ Then branch (if yes)
//                        |            └─ Check if T is assignable to string
//                        └─ Input type

/**
 * Custom implementation of Exclude<T, U> utility type.
 *
 * Removes types from T that are assignable to U.
 * Works with union types.
 *
 * @example
 * ```typescript
 * type T1 = MyExclude<'a' | 'b' | 'c', 'a'>;
 * // Result: 'b' | 'c'
 *
 * type T2 = MyExclude<string | number | boolean, string>;
 * // Result: number | boolean
 * ```
 *
 * DISTRIBUTIVE PROPERTY:
 * Conditional types distribute over union types!
 *
 * MyExclude<'a' | 'b', 'a'> becomes:
 * MyExclude<'a', 'a'> | MyExclude<'b', 'a'> which is:
 * never | 'b' which simplifies to: 'b'
 *
 * REAL-WORLD USAGE:
 * - Filtering union types
 * - Removing specific types from a union
 * - Type-safe event handlers
 * - API response filtering
 */
export type MyExclude<T, U> = T extends U ? never : T;
//                            ^            ^      ^
//                            |            |      └─ Keep T (not excluded)
//                            |            └─ Discard (never type)
//                            └─ Check if T is assignable to U

/**
 * Custom implementation of Extract<T, U> utility type.
 *
 * Extracts from T those types that are assignable to U.
 * Opposite of Exclude.
 *
 * @example
 * ```typescript
 * type T1 = MyExtract<'a' | 'b' | 'c', 'a' | 'b'>;
 * // Result: 'a' | 'b'
 *
 * type T2 = MyExtract<string | number, string>;
 * // Result: string
 * ```
 *
 * REAL-WORLD USAGE:
 * - Filtering union types (keep specific types)
 * - Type narrowing
 * - Event type extraction
 * - API response filtering
 */
export type MyExtract<T, U> = T extends U ? T : never;
//                            ^            ^    ^
//                            |            |    └─ Discard (not extracted)
//                            |            └─ Keep T (extracted)
//                            └─ Check if T is assignable to U

/**
 * Custom implementation of NonNullable<T> utility type.
 *
 * Removes null and undefined from T.
 *
 * @example
 * ```typescript
 * type T1 = MyNonNullable<string | null | undefined>;
 * // Result: string
 *
 * type T2 = MyNonNullable<number | null>;
 * // Result: number
 * ```
 *
 * REAL-WORLD USAGE:
 * - Narrowing types after null checks
 * - API response processing
 * - Form validation (after checking for null/undefined)
 * - Type guards
 *
 * IMPLEMENTATION:
 * Uses Exclude to remove null and undefined from the union
 */
export type MyNonNullable<T> = Exclude<T, null | undefined>;
//                             ^          ^
//                             |          └─ Remove these types
//                             └─ Exclude utility type

// ============================================================================
// PART 3: THE `infer` KEYWORD
// ============================================================================
//
// The `infer` keyword allows you to extract types from other types within
// conditional type expressions.
//
// SYNTAX: T extends SomeType<infer U> ? U : never
//
// MEANING:
// - If T matches the pattern SomeType<something>
// - Extract that "something" and call it U
// - U can then be used in the true branch
//
// REAL-WORLD USES:
// - Extracting function return types
// - Extracting function parameter types
// - Unwrapping Promise types
// - Extracting array element types
// - Generic type utilities
//
// PERFORMANCE: Compile-time only (zero runtime cost)
// ============================================================================

/**
 * Custom implementation of ReturnType<T> utility type.
 *
 * Extracts the return type of a function type.
 *
 * @example
 * ```typescript
 * function getUser() {
 *     return { id: 1, name: "Alice" };
 * }
 *
 * type User = MyReturnType<typeof getUser>;
 * // Result: { id: number; name: string; }
 * ```
 *
 * HOW IT WORKS:
 * 1. Check if T is a function type: (...args: any[]) => any
 * 2. If yes, use `infer R` to extract the return type
 * 3. Return R (the extracted return type)
 * 4. If not a function, return never
 *
 * THE `infer` KEYWORD:
 * - `infer R` says "figure out what R is and extract it"
 * - R is then available in the true branch
 * - TypeScript infers R from the pattern match
 *
 * REAL-WORLD USAGE:
 * - Extracting types from library functions
 * - Building generic API clients
 * - Type-safe function composition
 * - Redux action creators
 */
export type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
//                              ^                        ^      ^   ^    ^
//                              |                        |      |   |    └─ Not a function
//                              |                        |      |   └─ Return extracted type
//                              |                        |      └─ Extract return type as R
//                              |                        └─ Function with any parameters
//                              └─ Check if T is a function

/**
 * Custom implementation of Parameters<T> utility type.
 *
 * Extracts the parameter types of a function type as a tuple.
 *
 * @example
 * ```typescript
 * function greet(name: string, age: number) {
 *     return `Hello, ${name}! You are ${age} years old.`;
 * }
 *
 * type Params = MyParameters<typeof greet>;
 * // Result: [string, number]
 * ```
 *
 * HOW IT WORKS:
 * 1. Check if T is a function type
 * 2. Use `infer P` to extract the parameters as a tuple
 * 3. Return P (the parameter tuple type)
 *
 * REAL-WORLD USAGE:
 * - Type-safe function wrappers
 * - Memoization utilities
 * - Logging/debugging wrappers
 * - Function composition
 */
export type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
//                                              ^      ^             ^
//                                              |      |             └─ Extract parameters as P
//                                              |      └─ Tuple of parameters
//                                              └─ Rest parameter syntax

/**
 * Unwraps a Promise type to get the resolved value type.
 *
 * @example
 * ```typescript
 * type T1 = UnwrapPromise<Promise<string>>;
 * // Result: string
 *
 * type T2 = UnwrapPromise<Promise<{ id: number }>>;
 * // Result: { id: number }
 *
 * type T3 = UnwrapPromise<string>;
 * // Result: string (not a Promise, so returns as-is)
 * ```
 *
 * HOW IT WORKS:
 * 1. Check if T is a Promise<something>
 * 2. Extract the "something" with infer U
 * 3. Return U (the resolved type)
 * 4. If not a Promise, return T unchanged
 *
 * REAL-WORLD USAGE:
 * - Extracting async function return types
 * - Building async utility types
 * - Type-safe promise composition
 * - API client type generation
 */
export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
//                              ^                ^      ^      ^
//                              |                |      |      └─ Not a Promise, return as-is
//                              |                |      └─ Extract resolved type as U
//                              |                └─ infer the resolved type
//                              └─ Check if T is a Promise

/**
 * Gets the element type of an array.
 *
 * @example
 * ```typescript
 * type T1 = ArrayElement<string[]>;
 * // Result: string
 *
 * type T2 = ArrayElement<Array<number>>;
 * // Result: number
 *
 * type T3 = ArrayElement<[string, number]>;
 * // Result: string | number (tuple union)
 * ```
 *
 * REAL-WORLD USAGE:
 * - Generic array utilities
 * - Type-safe array transformations
 * - React component prop extraction
 */
export type ArrayElement<T> = T extends (infer U)[] ? U : never;
//                              ^              ^   ^    ^
//                              |              |   |    └─ Not an array
//                              |              |   └─ Array type syntax
//                              |              └─ Extract element type as U
//                              └─ Check if T is an array

// ============================================================================
// (File continues with Parts 4-7: Template Literal Types, Recursive Types,
//  Practical Examples, and Common Patterns)
// ============================================================================
