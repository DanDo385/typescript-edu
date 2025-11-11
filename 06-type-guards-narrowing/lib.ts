/**
 * ============================================================================
 * PRACTICE EXERCISES: PROJECT 06 - TYPE GUARDS & NARROWING
 * ============================================================================
 *
 * Complete these exercises to practice TypeScript type guards and narrowing.
 * Run tests: npm test -- 06-type-guards-narrowing/lib.test.ts
 *
 * Each exercise builds on concepts from solution.ts
 * ============================================================================
 */

// ============================================================================
// EXERCISE 1: typeof Type Guards
// ============================================================================

/**
 * TODO: Implement a function that repeats a value.
 *
 * Requirements:
 * - If value is string, repeat it n times
 * - If value is number, multiply it by n
 * - Use typeof to narrow types
 *
 * @example
 * repeat('ha', 3) // 'hahaha'
 * repeat(5, 3)    // 15
 */
export function repeat(value: string | number, n: number): string | number {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 1');
}

// ============================================================================
// EXERCISE 2: instanceof Type Guards
// ============================================================================

/**
 * TODO: Create error hierarchy and handler.
 *
 * Requirements:
 * - Create DatabaseError class (extends Error, has query: string)
 * - Create AuthenticationError class (extends Error, has userId: number)
 * - Implement handleAppError that returns appropriate message for each
 */

export class DatabaseError extends Error {
    // TODO: Implement this class
    constructor(message: string, public query: string) {
        super(message);
        throw new Error('TODO: Exercise 2a');
    }
}

export class AuthenticationError extends Error {
    // TODO: Implement this class
    constructor(message: string, public userId: number) {
        super(message);
        throw new Error('TODO: Exercise 2b');
    }
}

export function handleAppError(error: Error | DatabaseError | AuthenticationError): string {
    // TODO: Implement this function using instanceof
    throw new Error('TODO: Exercise 2c');
}

// ============================================================================
// EXERCISE 3: Custom Type Guards
// ============================================================================

/**
 * TODO: Implement type guards for these interfaces.
 */

export interface Point {
    x: number;
    y: number;
}

export interface Rectangle {
    x: number;
    y: number;
    width: number;
    height: number;
}

/**
 * TODO: Create type guard for Point.
 *
 * Requirements:
 * - Check that value is object
 * - Check that x and y properties exist and are numbers
 * - Return type should use "is" keyword
 */
export function isPoint(value: unknown): value is Point {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 3a');
}

/**
 * TODO: Create type guard for Rectangle.
 */
export function isRectangle(value: unknown): value is Rectangle {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 3b');
}

/**
 * TODO: Process shape based on type.
 *
 * Requirements:
 * - If Point, return "Point at (x, y)"
 * - If Rectangle, return "Rectangle at (x, y) with size width x height"
 * - Otherwise return "Unknown shape"
 */
export function describeShape(shape: unknown): string {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 3c');
}

// ============================================================================
// EXERCISE 4: Discriminated Unions
// ============================================================================

/**
 * TODO: Create payment method discriminated union.
 *
 * Requirements:
 * - CreditCard: { method: 'credit_card'; cardNumber: string; cvv: string }
 * - PayPal: { method: 'paypal'; email: string }
 * - BankTransfer: { method: 'bank_transfer'; accountNumber: string; routingNumber: string }
 * - Use "method" as discriminant
 */

export interface CreditCard {
    // TODO: Implement this interface
    method: 'credit_card';
}

export interface PayPal {
    // TODO: Implement this interface
    method: 'paypal';
}

export interface BankTransfer {
    // TODO: Implement this interface
    method: 'bank_transfer';
}

export type PaymentMethod = CreditCard | PayPal | BankTransfer;

/**
 * TODO: Process payment based on method.
 *
 * Requirements:
 * - Switch on discriminant "method"
 * - Return appropriate message for each payment type
 * - Use exhaustiveness check with never type
 */
export function processPayment(payment: PaymentMethod): string {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 4');
}

// ============================================================================
// EXERCISE 5: API Response with Discriminated Union
// ============================================================================

/**
 * TODO: Create API response type.
 *
 * Requirements:
 * - Success: { status: 'success'; data: T }
 * - Error: { status: 'error'; message: string; code: number }
 * - Loading: { status: 'loading'; progress?: number }
 */

export type Response<T> = any; // TODO: Implement this type

/**
 * TODO: Extract data from response or return default.
 *
 * Requirements:
 * - If success, return data
 * - Otherwise, return defaultValue
 * - Use type narrowing
 */
export function getData<T>(response: Response<T>, defaultValue: T): T {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 5');
}

// ============================================================================
// EXERCISE 6: in Operator Narrowing
// ============================================================================

/**
 * TODO: Create vehicle types.
 */

export interface Car {
    type: 'car';
    wheels: 4;
    drive: () => void;
}

export interface Motorcycle {
    type: 'motorcycle';
    wheels: 2;
    ride: () => void;
}

export interface Boat {
    type: 'boat';
    sail: () => void;
}

export type Vehicle = Car | Motorcycle | Boat;

/**
 * TODO: Operate vehicle based on its capabilities.
 *
 * Requirements:
 * - Use "in" operator to check for methods
 * - Call appropriate method (drive, ride, or sail)
 * - Return string describing action
 */
export function operateVehicle(vehicle: Vehicle): string {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 6');
}

// ============================================================================
// EXERCISE 7: Truthiness Narrowing
// ============================================================================

/**
 * TODO: Get first element of array or default.
 *
 * Requirements:
 * - Return first element if array is non-empty
 * - Return defaultValue if array is empty, null, or undefined
 * - Use truthiness narrowing
 */
export function firstOr<T>(array: T[] | null | undefined, defaultValue: T): T {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 7a');
}

/**
 * TODO: Filter out falsy values from array.
 *
 * Requirements:
 * - Remove false, 0, "", null, undefined, NaN
 * - Keep all truthy values
 * - Use type predicate
 */
export function filterTruthy<T>(array: T[]): NonNullable<T>[] {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 7b');
}

// ============================================================================
// EXERCISE 8: Assertion Functions
// ============================================================================

/**
 * TODO: Create assertion function for numbers.
 *
 * Requirements:
 * - Throw error if value is not a number
 * - Use "asserts" keyword
 * - After calling this, TypeScript should narrow value to number
 */
export function assertIsNumber(value: unknown): asserts value is number {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 8a');
}

/**
 * TODO: Create assertion for positive numbers.
 */
export function assertIsPositive(value: number): asserts value is number {
    // TODO: Implement this function (check value > 0)
    throw new Error('TODO: Exercise 8b');
}

/**
 * TODO: Use assertions to safely process number.
 *
 * Requirements:
 * - Assert value is number
 * - Assert number is positive
 * - Return square root
 */
export function safeSqrt(value: unknown): number {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 8c');
}

// ============================================================================
// EXERCISE 9: Never Type & Exhaustiveness
// ============================================================================

/**
 * TODO: Create notification type.
 */

export type NotificationType = 'info' | 'warning' | 'error' | 'success';

/**
 * TODO: Get icon for notification type.
 *
 * Requirements:
 * - Return 'ℹ️' for info
 * - Return '⚠️' for warning
 * - Return '❌' for error
 * - Return '✅' for success
 * - Use exhaustiveness check
 */
export function getNotificationIcon(type: NotificationType): string {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 9');
}

// ============================================================================
// EXERCISE 10: Real-World Form Validation
// ============================================================================

/**
 * TODO: Create validation result type.
 */

export type ValidationResult<T> = any; // TODO: Implement this discriminated union

/**
 * TODO: Validate username.
 *
 * Requirements:
 * - Must be at least 3 characters
 * - Must be at most 20 characters
 * - Must contain only alphanumeric characters
 * - Return { valid: true; value: string } or { valid: false; errors: string[] }
 */
export function validateUsername(username: string): ValidationResult<string> {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 10a');
}

/**
 * TODO: Validate password.
 *
 * Requirements:
 * - Must be at least 8 characters
 * - Must contain at least one uppercase letter
 * - Must contain at least one lowercase letter
 * - Must contain at least one number
 */
export function validatePassword(password: string): ValidationResult<string> {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 10b');
}

/**
 * TODO: Combine validation results.
 *
 * Requirements:
 * - If all valid, return { valid: true; value: combined object }
 * - If any invalid, return { valid: false; errors: all errors combined }
 */
export function combineValidations<T extends Record<string, any>>(
    validations: Record<keyof T, ValidationResult<any>>
): ValidationResult<T> {
    // TODO: Implement this function
    throw new Error('TODO: Exercise 10c');
}

// ============================================================================
// BONUS EXERCISES
// ============================================================================

/**
 * BONUS 1: Implement type-safe event emitter.
 *
 * Requirements:
 * - Support different event types with different payloads
 * - Use discriminated unions for type safety
 * - Implement on(), emit(), off() methods
 */

export type AppEvents = {
    'user:login': { userId: number; timestamp: Date };
    'user:logout': { userId: number };
    'data:update': { id: string; data: unknown };
};

export class TypedEventEmitter<T extends Record<string, any>> {
    // TODO: Implement this class
    constructor() {
        throw new Error('TODO: Bonus 1');
    }

    on<K extends keyof T>(event: K, handler: (payload: T[K]) => void): void {
        throw new Error('TODO: Bonus 1a');
    }

    emit<K extends keyof T>(event: K, payload: T[K]): void {
        throw new Error('TODO: Bonus 1b');
    }

    off<K extends keyof T>(event: K, handler: (payload: T[K]) => void): void {
        throw new Error('TODO: Bonus 1c');
    }
}

/**
 * BONUS 2: Implement Result type with map/flatMap.
 *
 * Similar to Rust's Result<T, E> with functional operations.
 */

export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

export function ok<T>(value: T): Result<T, never> {
    throw new Error('TODO: Bonus 2a');
}

export function err<E>(error: E): Result<never, E> {
    throw new Error('TODO: Bonus 2b');
}

/**
 * BONUS 3: Map over Result value if ok.
 */
export function mapResult<T, U, E>(
    result: Result<T, E>,
    fn: (value: T) => U
): Result<U, E> {
    throw new Error('TODO: Bonus 2c');
}

/**
 * BONUS 4: Chain Result-returning operations.
 */
export function flatMapResult<T, U, E>(
    result: Result<T, E>,
    fn: (value: T) => Result<U, E>
): Result<U, E> {
    throw new Error('TODO: Bonus 2d');
}
