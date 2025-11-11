/**
 * ============================================================================
 * YOUR WORKSPACE: PROJECT 01 - TYPE SYSTEM FUNDAMENTALS
 * ============================================================================
 *
 * This file contains TODO stubs for you to implement. Try to complete these
 * exercises before looking at solution.ts!
 *
 * INSTRUCTIONS:
 * 1. Read the README.md to understand the concepts
 * 2. Fill in the TODO sections below
 * 3. Run `npm test 01-type-system-fundamentals` to check your work
 * 4. Compare your solutions with solution.ts
 *
 * TIPS:
 * - Start simple, add complexity gradually
 * - Use TypeScript's type inference when possible
 * - Pay attention to compiler errors (they're helpful!)
 * - Refer to TYPESCRIPT_BASICS.md for syntax reference
 *
 * ============================================================================
 */

// ============================================================================
// EXERCISE 1: TYPE INFERENCE
// ============================================================================

/**
 * TODO: Create a function that demonstrates type inference.
 *
 * Requirements:
 * - Create variables with let and const to show different inference
 * - Include examples for: number, string, boolean, array, object
 * - Return an object containing all the inferred values
 *
 * HINT: TypeScript infers different types for let vs const!
 */
export function yourInferenceDemo() {
    // TODO: Add your implementation here

    // Example structure:
    // let count = ???;
    // const pi = ???;
    // let message = ???;
    // ...

    return {
        // TODO: Return your values
    };
}

// ============================================================================
// EXERCISE 2: PRIMITIVE TYPES
// ============================================================================

/**
 * TODO: Create a function that demonstrates all primitive types.
 *
 * Requirements:
 * - Use type annotations for: number, string, boolean, null, undefined, symbol, bigint
 * - Return an object containing examples of each type
 *
 * HINT: Remember the 'n' suffix for bigint!
 */
export function yourPrimitivesDemo() {
    // TODO: Add your implementation here

    // Example:
    // let age: number = ???;
    // let name: string = ???;
    // ...

    return {
        // TODO: Return your primitive examples
    };
}

// ============================================================================
// EXERCISE 3: UNION TYPES
// ============================================================================

/**
 * TODO: Create a type alias for an ID that can be string or number.
 *
 * HINT: Use the | operator
 */
export type YourID = any; // TODO: Replace 'any' with proper union type

/**
 * TODO: Create a type alias for a status that can be one of three string literals.
 *
 * Choose your own status values (e.g., "active", "inactive", "pending")
 *
 * HINT: String literal union
 */
export type YourStatus = any; // TODO: Replace 'any' with string literal union

/**
 * TODO: Implement a function that processes an ID (string or number).
 *
 * Requirements:
 * - If string: return it in uppercase
 * - If number: return it as a string
 * - Use type narrowing with typeof
 *
 * @param id - A string or number ID
 * @returns Processed ID as string
 */
export function yourProcessID(id: YourID): string {
    // TODO: Add your implementation here

    // HINT: Use typeof to narrow the type
    // if (typeof id === "string") { ... }
    // else { ... }

    throw new Error("Not implemented");
}

// ============================================================================
// EXERCISE 4: INTERSECTION TYPES
// ============================================================================

/**
 * TODO: Create a Person type with name and age.
 */
export type YourPerson = {
    // TODO: Add properties
};

/**
 * TODO: Create an Employee type with employeeId and department.
 */
export type YourEmployee = {
    // TODO: Add properties
};

/**
 * TODO: Create a Staff type that intersects Person and Employee.
 *
 * HINT: Use the & operator
 */
export type YourStaff = any; // TODO: Replace 'any' with intersection type

/**
 * TODO: Implement a function that creates a staff member.
 *
 * Requirements:
 * - Take person and employee as parameters
 * - Combine them into a single object
 * - Return the combined object
 *
 * HINT: Use object spread (...) operator
 */
export function yourCreateStaff(person: YourPerson, employee: YourEmployee): YourStaff {
    // TODO: Add your implementation here

    // HINT: return { ...person, ...employee };

    throw new Error("Not implemented");
}

// ============================================================================
// BONUS EXERCISES (OPTIONAL)
// ============================================================================

/**
 * BONUS 1: Create a discriminated union for a Result type.
 *
 * Requirements:
 * - Success case: { status: "success", data: T }
 * - Error case: { status: "error", message: string }
 *
 * HINT: Use a generic type parameter <T>
 */
// export type YourResult<T> = ???;

/**
 * BONUS 2: Create a function that uses the Result type.
 *
 * Requirements:
 * - Return Success if input is valid
 * - Return Error if input is invalid
 */
// export function yourValidate(input: string): YourResult<string> {
//     // TODO
// }

/**
 * BONUS 3: Create a utility type that makes all properties optional.
 *
 * HINT: Look up TypeScript's Partial<T> utility type, try to implement it yourself
 */
// export type YourPartial<T> = ???;

// ============================================================================
// TESTING YOUR WORK
// ============================================================================
//
// Run tests with:
// ```bash
// npm test 01-type-system-fundamentals
// ```
//
// Don't worry if tests fail at first! That's part of learning.
// Use the error messages to guide you.
//
// When you're done, compare your solution with solution.ts to see:
// - Alternative approaches
// - Best practices
// - Detailed explanations
// - Performance considerations
// ============================================================================
