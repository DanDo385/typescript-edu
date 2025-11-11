/**
 * ============================================================================
 * YOUR WORKSPACE: PROJECT 03 - GENERICS & CONSTRAINTS
 * ============================================================================
 *
 * Complete these exercises to master generics and constraints!
 *
 * INSTRUCTIONS:
 * 1. Read README.md for concepts
 * 2. Fill in the TODOs below
 * 3. Run tests: npm test 03-generics-constraints
 * 4. Compare with solution.ts
 * ============================================================================
 */

// ============================================================================
// EXERCISE 1: GENERIC FUNCTIONS
// ============================================================================

/**
 * TODO: Implement an identity function that preserves the type.
 * HINT: function identity<T>(value: T): T { ... }
 */
export function yourIdentity(value: any): any {
    // TODO: Replace 'any' with generic type
    return value;
}

/**
 * TODO: Implement a function that reverses an array.
 * Should work with any array type.
 */
export function yourReverse<T>(arr: T[]): T[] {
    // TODO: Implement array reversal
    throw new Error("Not implemented");
}

/**
 * TODO: Implement a function that swaps two elements in a tuple.
 * Input: [A, B] → Output: [B, A]
 */
export function yourSwap(pair: any): any {
    // TODO: Add generic types
    throw new Error("Not implemented");
}

// ============================================================================
// EXERCISE 2: GENERIC CONSTRAINTS
// ============================================================================

/**
 * TODO: Implement getProperty with proper constraints.
 * Should only allow valid property names.
 *
 * HINT: <T, K extends keyof T>
 */
export function yourGetProperty(obj: any, key: any): any {
    // TODO: Add generic types and constraints
    throw new Error("Not implemented");
}

/**
 * TODO: Implement a function that merges two objects.
 * Should return an object with all properties from both.
 *
 * HINT: Intersection types with generics
 */
export function yourMerge(obj1: any, obj2: any): any {
    // TODO: Add generic types
    throw new Error("Not implemented");
}

// ============================================================================
// EXERCISE 3: GENERIC CLASS
// ============================================================================

/**
 * TODO: Implement a generic Box class that holds a value.
 *
 * Should have:
 * - constructor(value: T)
 * - getValue(): T
 * - setValue(value: T): void
 * - map<U>(fn: (value: T) => U): Box<U>
 */
export class YourBox<T> {
    // TODO: Implement
}

/**
 * TODO: Implement a generic Pair class.
 * Should hold two values of potentially different types.
 */
export class YourPair {
    // TODO: Add generic types and implementation
}

// ============================================================================
// BONUS: ADVANCED CHALLENGES
// ============================================================================

/**
 * BONUS 1: Implement a generic LinkedList class.
 *
 * Should have:
 * - append(value: T): void
 * - prepend(value: T): void
 * - toArray(): T[]
 */
// export class LinkedList<T> { ... }

/**
 * BONUS 2: Implement a generic memoize function.
 * Should cache function results based on arguments.
 */
// export function memoize<T extends (...args: any[]) => any>(fn: T): T { ... }

/**
 * BONUS 3: Implement a generic debounce function.
 */
// export function debounce<T extends (...args: any[]) => any>(
//     fn: T,
//     delay: number
// ): T { ... }
