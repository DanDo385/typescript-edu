/**
 * ============================================================================
 * PROJECT 03: GENERICS & CONSTRAINTS
 * ============================================================================
 *
 * 🎯 LEARNING OBJECTIVES:
 *    - Write generic functions that work with any type safely
 *    - Use type constraints with the extends keyword
 *    - Implement generic classes and interfaces
 *    - Apply multiple type parameters
 *    - Understand variance (covariance and contravariance)
 *    - Build reusable, type-safe data structures
 *
 * 🔥 WHY THIS MATTERS:
 *    Generics are the foundation of reusable code in TypeScript. They enable:
 *    - Writing DRY code that works with multiple types
 *    - Building type-safe libraries and frameworks
 *    - Creating reusable components (React, form builders, etc.)
 *    - Implementing type-safe data structures
 *
 *    Real-world context: Libraries like React, Lodash, RxJS, and Redux all
 *    use generics extensively. Without generics, you'd need separate Stack
 *    implementations for numbers, strings, objects, etc.
 *
 * 💭 THE PROBLEM:
 *    Without generics, you must choose between type safety and reusability:
 *
 *    ```typescript
 *    // Option 1: Type-safe but not reusable
 *    function identityNumber(value: number): number {
 *        return value;
 *    }
 *    function identityString(value: string): string {
 *        return value;
 *    }
 *    // Need separate functions for each type!
 *
 *    // Option 2: Reusable but not type-safe
 *    function identity(value: any): any {
 *        return value;
 *    }
 *    const num = identity(42);      // Type: any (lost type information!)
 *    const str = identity("hello"); // Type: any (lost type information!)
 *    ```
 *
 * 💡 THE SOLUTION:
 *    Generics provide type safety AND reusability:
 *
 *    ```typescript
 *    function identity<T>(value: T): T {
 *        return value;
 *    }
 *
 *    const num = identity(42);      // Type: number (preserved!)
 *    const str = identity("hello"); // Type: string (preserved!)
 *    ```
 *
 * ⚡ PERFORMANCE CHARACTERISTICS:
 *    - Compile time: ~5-20ms for generic type resolution
 *    - Runtime cost: ZERO (generics are erased)
 *    - Bundle size: No impact (types erased)
 *    - Code reuse: Massive (one implementation, infinite types)
 *
 * 🌍 LANGUAGE COMPARISON:
 *    TypeScript: Generics with structural typing
 *    Python: No generics (uses duck typing)
 *    Rust: Powerful generics with traits
 *    Go: Generics added in 1.18 (simpler than TypeScript)
 *    Java/C#: Generics with nominal typing
 *    C++: Templates (Turing-complete, complex)
 *
 * ============================================================================
 */

// ============================================================================
// PART 1: GENERIC FUNCTIONS
// ============================================================================

/**
 * Identity function - the simplest generic function.
 *
 * Returns the input value unchanged, preserving its type.
 *
 * @template T - The type of the input value
 * @param value - The value to return
 * @returns The same value with preserved type
 *
 * @example
 * ```typescript
 * const num = identity(42);       // Type: 42 (literal)
 * const str = identity("hello");  // Type: "hello" (literal)
 * const arr = identity([1, 2]);   // Type: number[]
 * ```
 *
 * HOW IT WORKS:
 * - <T> declares a type parameter (like a variable for types)
 * - T can be any type (number, string, object, etc.)
 * - TypeScript infers T from the argument
 * - The return type matches the input type
 *
 * COMPARISON:
 * ```typescript
 * // Without generics (loses type information)
 * function identity(value: any): any {
 *     return value;
 * }
 * const result = identity(42); // Type: any ❌
 *
 * // With generics (preserves type information)
 * function identity<T>(value: T): T {
 *     return value;
 * }
 * const result = identity(42); // Type: 42 ✅
 * ```
 */
export function identity<T>(value: T): T {
    //                  ^      ^       ^
    //                  |      |       └─ Return type (same as input)
    //                  |      └─ Parameter type
    //                  └─ Type parameter declaration
    return value;
}

/**
 * Gets the first element of an array.
 *
 * @template T - The array element type
 * @param arr - The array to get the first element from
 * @returns The first element, or undefined if array is empty
 *
 * @example
 * ```typescript
 * const first1 = getFirst([1, 2, 3]);          // Type: number | undefined
 * const first2 = getFirst(["a", "b"]);         // Type: string | undefined
 * const first3 = getFirst<string>(["hello"]);  // Explicit type parameter
 * ```
 */
export function getFirst<T>(arr: T[]): T | undefined {
    //                     ^    ^       ^
    //                     |    |       └─ Return type: T or undefined
    //                     |    └─ Parameter: array of T
    //                     └─ Type parameter
    return arr[0];
    //     ^
    //     └─ Array access (might be undefined if empty)
}

/**
 * Gets the last element of an array.
 *
 * Demonstrates type inference with generic constraints.
 */
export function getLast<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

/**
 * Creates a pair (tuple) from two values.
 *
 * Demonstrates multiple type parameters.
 *
 * @template A - Type of first value
 * @template B - Type of second value
 * @param first - First value
 * @param second - Second value
 * @returns Tuple containing both values
 *
 * @example
 * ```typescript
 * const pair1 = makePair(42, "hello");        // Type: [number, string]
 * const pair2 = makePair(true, [1, 2]);       // Type: [boolean, number[]]
 * const pair3 = makePair<string, number>("age", 30); // Explicit types
 * ```
 *
 * MULTIPLE TYPE PARAMETERS:
 * - Can have as many as needed: <A, B, C, D, ...>
 * - Each is independent
 * - TypeScript infers each separately
 * - Useful for functions that work with multiple types
 */
export function makePair<A, B>(first: A, second: B): [A, B] {
    //                    ^  ^     ^         ^        ^
    //                    |  |     |         |        └─ Return tuple type
    //                    |  |     |         └─ Second parameter type
    //                    |  |     └─ First parameter type
    //                    |  └─ Second type parameter
    //                    └─ First type parameter
    return [first, second];
    //     ^       ^
    //     └───────┴─ Tuple creation
}

// ============================================================================
// PART 2: GENERIC CONSTRAINTS
// ============================================================================

/**
 * Gets a property value from an object using a key.
 *
 * This demonstrates generic constraints with the extends keyword.
 *
 * @template T - The object type
 * @template K - The key type (must be a key of T)
 * @param obj - The object to get property from
 * @param key - The property key
 * @returns The property value
 *
 * @example
 * ```typescript
 * const user = { id: 1, name: "Alice", age: 30 };
 * const name = getProperty(user, "name");    // Type: string
 * const age = getProperty(user, "age");      // Type: number
 * // getProperty(user, "email");             // ❌ Error: "email" not in user
 * ```
 *
 * GENERIC CONSTRAINTS:
 * - K extends keyof T means: K must be a key of T
 * - This prevents accessing non-existent properties
 * - TypeScript enforces this at compile time
 * - Return type T[K] is the property's type
 *
 * COMPARISON WITH ANY:
 * ```typescript
 * // Without constraints (unsafe)
 * function getProperty(obj: any, key: string): any {
 *     return obj[key]; // No type safety!
 * }
 *
 * // With constraints (type-safe)
 * function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
 *     return obj[key]; // Type-safe!
 * }
 * ```
 */
export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    //                         ^            ^         ^      ^      ^
    //                         |            |         |      |      └─ Indexed access type
    //                         |            |         |      └─ Key parameter
    //                         |            |         └─ Object parameter
    //                         |            └─ Constraint: K must be key of T
    //                         └─ Type parameters
    return obj[key];
}

/**
 * Sets a property value on an object.
 *
 * Type-safe property setter using generics.
 */
export function setProperty<T, K extends keyof T>(
    obj: T,
    key: K,
    value: T[K]
): void {
    obj[key] = value;
}

/**
 * Gets the length of any value that has a length property.
 *
 * This demonstrates constraint with specific structure.
 *
 * @template T - Type that has a length property
 * @param value - Value with length (string, array, etc.)
 * @returns The length
 *
 * @example
 * ```typescript
 * const len1 = getLength("hello");      // 5 (string)
 * const len2 = getLength([1, 2, 3]);    // 3 (array)
 * const len3 = getLength({length: 10}); // 10 (object with length)
 * // getLength(42);                     // ❌ Error: number has no length
 * ```
 *
 * STRUCTURAL CONSTRAINT:
 * - T extends { length: number } means: T must have length property
 * - Works with any type that has length (duck typing)
 * - More flexible than specific types
 */
export function getLength<T extends { length: number }>(value: T): number {
    //                       ^                              ^
    //                       |                              └─ Return type
    //                       └─ Constraint: must have length property
    return value.length;
    //           ^
    //           └─ TypeScript knows this exists (from constraint)
}

/**
 * Finds an element in an array by comparing a property.
 *
 * Demonstrates generic constraints with multiple parameters.
 */
export function findByProperty<T, K extends keyof T>(
    arr: T[],
    key: K,
    value: T[K]
): T | undefined {
    return arr.find(item => item[key] === value);
}

// ============================================================================
// PART 3: GENERIC CLASSES
// ============================================================================

/**
 * Generic Stack data structure (LIFO - Last In, First Out).
 *
 * Demonstrates:
 * - Generic classes
 * - Type-safe data structures
 * - Private generic state
 *
 * @template T - The type of elements in the stack
 *
 * @example
 * ```typescript
 * const numberStack = new Stack<number>();
 * numberStack.push(1);
 * numberStack.push(2);
 * numberStack.pop(); // 2
 *
 * const stringStack = new Stack<string>();
 * stringStack.push("hello");
 * stringStack.push("world");
 * stringStack.pop(); // "world"
 * ```
 *
 * REAL-WORLD USAGE:
 * - Undo/redo functionality
 * - Expression evaluation
 * - Backtracking algorithms
 * - Browser history
 */
export class Stack<T> {
    //             ^
    //             └─ Type parameter for the class
    private items: T[] = [];
    //             ^
    //             └─ Array of generic type T

    /**
     * Adds an element to the top of the stack.
     */
    push(item: T): void {
        //     ^
        //     └─ Parameter type matches class type parameter
        this.items.push(item);
    }

    /**
     * Removes and returns the top element.
     * Returns undefined if stack is empty.
     */
    pop(): T | undefined {
        //     ^
        //     └─ Return type uses class type parameter
        return this.items.pop();
    }

    /**
     * Returns the top element without removing it.
     */
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    /**
     * Checks if the stack is empty.
     */
    isEmpty(): boolean {
        return this.items.length === 0;
    }

    /**
     * Returns the number of elements in the stack.
     */
    size(): number {
        return this.items.length;
    }

    /**
     * Removes all elements from the stack.
     */
    clear(): void {
        this.items = [];
    }

    /**
     * Returns all elements as an array (bottom to top).
     */
    toArray(): T[] {
        return [...this.items];
    }
}

/**
 * Generic Queue data structure (FIFO - First In, First Out).
 *
 * @template T - The type of elements in the queue
 *
 * @example
 * ```typescript
 * const queue = new Queue<string>();
 * queue.enqueue("first");
 * queue.enqueue("second");
 * queue.dequeue(); // "first"
 * ```
 *
 * REAL-WORLD USAGE:
 * - Task queues
 * - Message queues
 * - BFS algorithms
 * - Print spoolers
 */
export class Queue<T> {
    private items: T[] = [];

    /**
     * Adds an element to the end of the queue.
     */
    enqueue(item: T): void {
        this.items.push(item);
    }

    /**
     * Removes and returns the first element.
     */
    dequeue(): T | undefined {
        return this.items.shift();
    }

    /**
     * Returns the first element without removing it.
     */
    peek(): T | undefined {
        return this.items[0];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }

    clear(): void {
        this.items = [];
    }

    toArray(): T[] {
        return [...this.items];
    }
}

/**
 * Generic key-value cache with LRU (Least Recently Used) eviction.
 *
 * Demonstrates:
 * - Generic classes with multiple type parameters
 * - Complex generic logic
 * - Real-world caching pattern
 *
 * @template K - The key type
 * @template V - The value type
 */
export class LRUCache<K, V> {
    //                 ^  ^
    //                 |  └─ Value type
    //                 └─ Key type
    private cache: Map<K, V>;
    //                 ^  ^
    //                 └──┴─ Map uses both type parameters
    private capacity: number;

    constructor(capacity: number) {
        this.cache = new Map();
        this.capacity = capacity;
    }

    /**
     * Gets a value by key, marking it as recently used.
     */
    get(key: K): V | undefined {
        //      ^    ^
        //      |    └─ Return value type
        //      └─ Parameter uses key type
        if (!this.cache.has(key)) {
            return undefined;
        }

        // Move to end (most recently used)
        const value = this.cache.get(key)!;
        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    /**
     * Sets a key-value pair, evicting LRU if needed.
     */
    set(key: K, value: V): void {
        //      ^         ^
        //      |         └─ Value parameter type
        //      └─ Key parameter type
        // Delete if exists (will re-add at end)
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        // Evict oldest if at capacity
        if (this.cache.size >= this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }

        this.cache.set(key, value);
    }

    has(key: K): boolean {
        return this.cache.has(key);
    }

    size(): number {
        return this.cache.size;
    }

    clear(): void {
        this.cache.clear();
    }
}

// ============================================================================
// PART 4: GENERIC INTERFACES
// ============================================================================

/**
 * Generic interface for comparable objects.
 *
 * Any type implementing this interface can be compared.
 */
export interface Comparable<T> {
    //                      ^
    //                      └─ Type parameter for interface
    compareTo(other: T): number;
    //              ^
    //              └─ Parameter uses interface type parameter
    // Returns: negative if this < other
    //          zero if this === other
    //          positive if this > other
}

/**
 * Generic interface for a repository pattern.
 *
 * Demonstrates common generic interface pattern for data access.
 */
export interface Repository<T> {
    find(id: string): Promise<T | null>;
    findAll(): Promise<T[]>;
    create(entity: T): Promise<T>;
    update(id: string, entity: Partial<T>): Promise<T>;
    delete(id: string): Promise<void>;
}

/**
 * Generic result type for operations that can fail.
 *
 * Demonstrates union with generics (like Rust's Result).
 */
export type Result<T, E = Error> =
    //             ^  ^
    //             |  └─ Error type (defaults to Error)
    //             └─ Success value type
    | { success: true; value: T }
    //                         ^
    //                         └─ Success contains value of type T
    | { success: false; error: E };
    //                          ^
    //                          └─ Failure contains error of type E

/**
 * Creates a success result.
 */
export function success<T>(value: T): Result<T> {
    return { success: true, value };
}

/**
 * Creates a failure result.
 */
export function failure<E = Error>(error: E): Result<never, E> {
    return { success: false, error };
}

// ============================================================================
// PART 5: REAL-WORLD EXAMPLES
// ============================================================================

/**
 * Generic API client for type-safe HTTP requests.
 *
 * Demonstrates practical use of generics in real applications.
 */
export class ApiClient {
    constructor(private baseUrl: string) {}

    /**
     * Performs a GET request with type-safe response.
     *
     * @template T - The expected response type
     * @param endpoint - API endpoint path
     * @returns Promise of typed response
     */
    async get<T>(endpoint: string): Promise<T> {
        //       ^                          ^
        //       |                          └─ Return typed Promise
        //       └─ Generic method
        const response = await fetch(`${this.baseUrl}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json() as T;
        //                        ^
        //                        └─ Type assertion (cast to T)
    }

    /**
     * Performs a POST request with typed body and response.
     */
    async post<TBody, TResponse>(
        endpoint: string,
        body: TBody
    ): Promise<TResponse> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json() as TResponse;
    }
}

/**
 * Generic form validator.
 *
 * Validates form data with type safety.
 */
export class FormValidator<T> {
    //                      ^
    //                      └─ Form data type
    private rules: Map<keyof T, (value: any) => boolean> = new Map();
    //                  ^
    //                  └─ Rules map keys to form field names

    /**
     * Adds a validation rule for a field.
     */
    addRule<K extends keyof T>(
        //      ^
        //      └─ Field name must be a key of T
        field: K,
        validator: (value: T[K]) => boolean
        //                 ^
        //                 └─ Validator receives field's type
    ): this {
        this.rules.set(field, validator);
        return this; // Fluent interface
    }

    /**
     * Validates form data against all rules.
     */
    validate(data: T): { valid: boolean; errors: Partial<Record<keyof T, string>> } {
        //           ^
        //           └─ Data must match form type
        const errors: Partial<Record<keyof T, string>> = {};
        let valid = true;

        for (const [field, validator] of this.rules) {
            const value = data[field];
            if (!validator(value)) {
                errors[field] = `Validation failed for ${String(field)}`;
                valid = false;
            }
        }

        return { valid, errors };
    }
}

// ============================================================================
// PERFORMANCE NOTE:
// All generics are erased at compile time. The JavaScript generated is
// identical to non-generic code. There is ZERO runtime overhead.
// ============================================================================
