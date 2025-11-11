/**
 * ============================================================================
 * YOUR WORKSPACE: PROJECT 02 - ADVANCED TYPES
 * ============================================================================
 *
 * Complete these exercises to master advanced type transformations!
 *
 * INSTRUCTIONS:
 * 1. Read README.md for concepts
 * 2. Fill in the TODOs below
 * 3. Run tests: npm test 02-advanced-types
 * 4. Compare with solution.ts
 * ============================================================================
 */

// ============================================================================
// EXERCISE 1: MAPPED TYPES
// ============================================================================

/**
 * TODO: Implement your own Partial<T> type.
 * Make all properties of T optional.
 *
 * HINT: Use [P in keyof T]?: T[P]
 */
export type YourPartial<T> = any; // TODO

/**
 * TODO: Implement your own Readonly<T> type.
 * Make all properties of T readonly.
 */
export type YourReadonly<T> = any; // TODO

/**
 * TODO: Implement your own Pick<T, K> type.
 * Pick only properties K from T.
 */
export type YourPick<T, K extends keyof T> = any; // TODO

// ============================================================================
// EXERCISE 2: CONDITIONAL TYPES
// ============================================================================

/**
 * TODO: Create a type that checks if T is a number.
 * Should return true if T is number, false otherwise.
 *
 * HINT: T extends number ? true : false
 */
export type IsNumber<T> = any; // TODO

/**
 * TODO: Implement your own Exclude<T, U> type.
 * Remove types from T that are assignable to U.
 */
export type YourExclude<T, U> = any; // TODO

/**
 * TODO: Implement NonNullable<T> type.
 * Remove null and undefined from T.
 *
 * HINT: Use Exclude
 */
export type YourNonNullable<T> = any; // TODO

// ============================================================================
// EXERCISE 3: THE INFER KEYWORD
// ============================================================================

/**
 * TODO: Implement ReturnType<T>.
 * Extract the return type of a function.
 *
 * HINT: T extends (...args: any[]) => infer R ? R : never
 */
export type YourReturnType<T> = any; // TODO

/**
 * TODO: Implement a type that unwraps arrays.
 * Extract the element type from an array type.
 *
 * HINT: T extends (infer U)[] ? U : never
 */
export type YourArrayElement<T> = any; // TODO

/**
 * TODO: Implement a type that unwraps Promise types.
 */
export type YourUnwrapPromise<T> = any; // TODO

// ============================================================================
// BONUS: ADVANCED CHALLENGES
// ============================================================================

/**
 * BONUS 1: Create a DeepPartial<T> type.
 * Makes all properties optional recursively (including nested objects).
 *
 * HINT: Use conditional types and recursion
 */
// export type DeepPartial<T> = ???;

/**
 * BONUS 2: Create a DeepReadonly<T> type.
 * Makes all properties readonly recursively.
 */
// export type DeepReadonly<T> = ???;

/**
 * BONUS 3: Create a type that gets all function property names from an object.
 *
 * Example:
 * interface Obj {
 *     name: string;
 *     greet: () => void;
 *     age: number;
 *     sayHello: (name: string) => string;
 * }
 *
 * FunctionPropertyNames<Obj> should be 'greet' | 'sayHello'
 */
// export type FunctionPropertyNames<T> = ???;
