/**
 * ============================================================================
 * PROJECT 06: TYPE GUARDS & NARROWING
 * ============================================================================
 *
 * Type guards are runtime checks that refine types within conditional blocks.
 * TypeScript's control flow analysis tracks type narrowing automatically.
 *
 * KEY CONCEPTS:
 * - typeof type guards (primitives)
 * - instanceof type guards (classes)
 * - Custom type guards (type predicates)
 * - Discriminated unions (tagged unions)
 * - in operator narrowing
 * - Truthiness narrowing
 * - Equality narrowing
 * - Never type for exhaustiveness
 *
 * WHY TYPE GUARDS MATTER:
 * - Enable safe handling of union types
 * - Provide compile-time and runtime safety
 * - Eliminate type assertions (as casting)
 * - Enable discriminated union patterns
 * - Zero runtime cost (just JavaScript checks)
 *
 * COMPARISON WITH OTHER LANGUAGES:
 * - Python: isinstance(), type() - but no compile-time checking
 * - Rust: match with pattern matching, Option<T>
 * - Go: Type assertions with ok pattern: value, ok := x.(Type)
 * - Java: instanceof + casting required
 *
 * TypeScript advantage: Control flow analysis tracks narrowing automatically!
 * ============================================================================
 */

// ============================================================================
// PART 1: TYPEOF TYPE GUARDS (Primitives)
// ============================================================================

/**
 * typeof operator narrows primitive types.
 *
 * Supported checks:
 * - "string", "number", "boolean", "symbol"
 * - "undefined", "object", "function"
 *
 * Note: typeof null === "object" (JavaScript quirk!)
 */

/**
 * Pads a value to a specified length.
 * Demonstrates typeof narrowing for string | number union.
 */
export function padLeft(value: string, padding: string | number): string {
    // Before narrowing: padding is string | number

    if (typeof padding === 'number') {
        // ✓ Inside this block: padding is narrowed to number
        return ' '.repeat(padding) + value;
    }

    // ✓ Here: padding is narrowed to string (number eliminated)
    return padding + value;
}

/**
 * Formats a value for display.
 * Demonstrates handling multiple primitive types.
 */
export function formatValue(value: string | number | boolean | null | undefined): string {
    // typeof narrowing for each primitive type

    if (typeof value === 'string') {
        return `"${value}"`;  // Quoted string
    }

    if (typeof value === 'number') {
        return value.toFixed(2);  // Number with 2 decimals
    }

    if (typeof value === 'boolean') {
        return value ? 'YES' : 'NO';  // Boolean as YES/NO
    }

    if (value === null) {
        return 'NULL';  // null (typeof null === "object", so we check equality)
    }

    if (value === undefined) {
        return 'UNDEFINED';  // undefined
    }

    // TypeScript knows this is unreachable
    const _exhaustive: never = value;
    return _exhaustive;
}

// ============================================================================
// PART 2: INSTANCEOF TYPE GUARDS (Classes)
// ============================================================================

/**
 * instanceof checks if object is instance of a class.
 * Works with class constructors, not interfaces (interfaces don't exist at runtime).
 */

export class NetworkError extends Error {
    constructor(
        message: string,
        public statusCode: number,
        public url: string
    ) {
        super(message);
        this.name = 'NetworkError';
    }
}

export class ValidationError extends Error {
    constructor(
        message: string,
        public field: string,
        public value: any
    ) {
        super(message);
        this.name = 'ValidationError';
    }
}

/**
 * Handles different error types using instanceof.
 */
export function handleError(error: Error | NetworkError | ValidationError): string {
    // Check most specific types first

    if (error instanceof ValidationError) {
        // ✓ Narrowed to ValidationError
        return `Validation failed for ${error.field}: ${error.message}`;
    }

    if (error instanceof NetworkError) {
        // ✓ Narrowed to NetworkError
        return `Network error (${error.statusCode}) at ${error.url}: ${error.message}`;
    }

    // ✓ Narrowed to base Error
    return `Error: ${error.message}`;
}

/**
 * Example domain classes.
 */
export class User {
    constructor(
        public id: number,
        public name: string,
        public email: string
    ) {}
}

export class Product {
    constructor(
        public id: number,
        public name: string,
        public price: number
    ) {}
}

/**
 * Processes entities using instanceof.
 */
export function processEntity(entity: User | Product): string {
    if (entity instanceof User) {
        // ✓ TypeScript knows entity is User here
        return `User: ${entity.name} (${entity.email})`;
    }

    if (entity instanceof Product) {
        // ✓ TypeScript knows entity is Product here
        return `Product: ${entity.name} - $${entity.price}`;
    }

    // Unreachable
    const _exhaustive: never = entity;
    return _exhaustive;
}

// ============================================================================
// PART 3: CUSTOM TYPE GUARDS (Type Predicates)
// ============================================================================

/**
 * Custom type guards use "is" keyword to define type predicates.
 *
 * Syntax: function isType(value: unknown): value is Type { ... }
 *
 * When function returns true, TypeScript narrows type in caller's scope.
 */

/**
 * Type guard for checking if value is string.
 */
export function isString(value: unknown): value is string {
    return typeof value === 'string';
}

/**
 * Type guard for checking if value is number.
 */
export function isNumber(value: unknown): value is number {
    return typeof value === 'number' && !isNaN(value);
}

/**
 * Type guard for checking if value is array.
 */
export function isArray(value: unknown): value is unknown[] {
    return Array.isArray(value);
}

/**
 * Generic type guard for non-null values.
 */
export function isDefined<T>(value: T | null | undefined): value is T {
    return value !== null && value !== undefined;
}

/**
 * Interface for User objects.
 */
export interface IUser {
    id: number;
    name: string;
    email: string;
}

/**
 * Custom type guard for User interface.
 * Demonstrates structural checking.
 */
export function isUser(value: unknown): value is IUser {
    // Check if value is object
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const obj = value as Record<string, unknown>;

    // Check all required properties
    return (
        typeof obj.id === 'number' &&
        typeof obj.name === 'string' &&
        typeof obj.email === 'string'
    );
}

/**
 * Uses custom type guard to safely process unknown data.
 */
export function processUnknownData(data: unknown): string {
    if (isUser(data)) {
        // ✓ TypeScript knows data is IUser here!
        return `User: ${data.name} (${data.email})`;
    }

    if (isString(data)) {
        // ✓ data is string
        return `String: ${data}`;
    }

    if (isNumber(data)) {
        // ✓ data is number
        return `Number: ${data}`;
    }

    return 'Unknown type';
}

// ============================================================================
// PART 4: DISCRIMINATED UNIONS (Tagged Unions)
// ============================================================================

/**
 * Discriminated unions use a common "tag" property to distinguish types.
 *
 * This is the most powerful pattern for type-safe unions!
 *
 * Comparison with other languages:
 * - Rust: enum with variants (sum types)
 * - Haskell: Algebraic data types
 * - F#: Discriminated unions
 * - TypeScript: Tagged unions with literal types
 */

/**
 * Shape types with discriminant property "kind".
 */
export interface Circle {
    kind: 'circle';  // Literal type as discriminant
    radius: number;
}

export interface Rectangle {
    kind: 'rectangle';
    width: number;
    height: number;
}

export interface Triangle {
    kind: 'triangle';
    base: number;
    height: number;
}

export type Shape = Circle | Rectangle | Triangle;

/**
 * Calculates area using discriminated union.
 * TypeScript narrows type based on "kind" property.
 */
export function getArea(shape: Shape): number {
    // Switch on discriminant
    switch (shape.kind) {
        case 'circle':
            // ✓ shape is Circle here
            return Math.PI * shape.radius ** 2;

        case 'rectangle':
            // ✓ shape is Rectangle here
            return shape.width * shape.height;

        case 'triangle':
            // ✓ shape is Triangle here
            return (shape.base * shape.height) / 2;

        default:
            // Exhaustiveness check: ensures all cases handled
            const _exhaustive: never = shape;
            throw new Error(`Unhandled shape: ${_exhaustive}`);
    }
}

/**
 * API response types using discriminated union.
 */
export interface SuccessResponse<T> {
    status: 'success';
    data: T;
}

export interface ErrorResponse {
    status: 'error';
    error: string;
    code: number;
}

export interface LoadingResponse {
    status: 'loading';
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse | LoadingResponse;

/**
 * Handles API response using discriminated union.
 */
export function handleResponse<T>(response: ApiResponse<T>): string {
    switch (response.status) {
        case 'success':
            // ✓ response is SuccessResponse<T>
            return `Success: ${JSON.stringify(response.data)}`;

        case 'error':
            // ✓ response is ErrorResponse
            return `Error ${response.code}: ${response.error}`;

        case 'loading':
            // ✓ response is LoadingResponse
            return 'Loading...';

        default:
            const _exhaustive: never = response;
            return _exhaustive;
    }
}

// ============================================================================
// PART 5: IN OPERATOR NARROWING
// ============================================================================

/**
 * "in" operator checks if property exists on object.
 * TypeScript uses this to narrow union types.
 */

export interface Cat {
    name: string;
    meow: () => void;
}

export interface Dog {
    name: string;
    bark: () => void;
}

export type Pet = Cat | Dog;

/**
 * Makes pet vocalize using "in" operator.
 */
export function makeSound(pet: Pet): void {
    if ('meow' in pet) {
        // ✓ pet is Cat (has meow method)
        pet.meow();
    } else {
        // ✓ pet is Dog (meow eliminated, so must be Dog)
        pet.bark();
    }
}

/**
 * Handles optional properties with "in" operator.
 */
export interface BasicUser {
    id: number;
    name: string;
}

export interface AdminUser extends BasicUser {
    adminLevel: number;
    permissions: string[];
}

/**
 * Checks if user is admin.
 */
export function isAdmin(user: BasicUser | AdminUser): user is AdminUser {
    return 'adminLevel' in user && 'permissions' in user;
}

/**
 * Gets user description based on type.
 */
export function getUserInfo(user: BasicUser | AdminUser): string {
    if (isAdmin(user)) {
        // ✓ user is AdminUser
        return `Admin ${user.name} (Level ${user.adminLevel})`;
    }

    // ✓ user is BasicUser
    return `User ${user.name}`;
}

// ============================================================================
// PART 6: TRUTHINESS NARROWING
// ============================================================================

/**
 * Truthiness narrowing eliminates null/undefined/falsy values.
 *
 * Falsy values: false, 0, -0, 0n, "", null, undefined, NaN
 */

/**
 * Prints value if it's truthy.
 */
export function printIfTruthy(value: string | null | undefined): void {
    if (value) {
        // ✓ value is string here (null and undefined eliminated)
        console.log(value.toUpperCase());
    }
}

/**
 * Gets length of string, or 0 if null/undefined.
 */
export function getLength(value: string | null | undefined): number {
    // Guard against null/undefined
    if (!value) {
        return 0;
    }

    // ✓ value is string
    return value.length;
}

/**
 * Filters array, removing null/undefined values.
 */
export function compact<T>(array: (T | null | undefined)[]): T[] {
    return array.filter((item): item is T => {
        // Type predicate: returns true if item is T (not null/undefined)
        return item != null;  // != catches both null and undefined
    });
}

// ============================================================================
// PART 7: EQUALITY NARROWING
// ============================================================================

/**
 * Equality checks (===, !==) narrow types.
 */

export function compare(x: string | number, y: string | boolean): void {
    if (x === y) {
        // Both must be same type for === to be true
        // ✓ x and y are both string (only common type)
        console.log(x.toUpperCase());
        console.log(y.toUpperCase());
    }
}

/**
 * Processes value based on special cases.
 */
export function processValue(value: string | number | null): string {
    if (value === null) {
        // ✓ value is null
        return 'No value';
    }

    // ✓ value is string | number (null eliminated)
    if (typeof value === 'string') {
        return value.toUpperCase();
    }

    // ✓ value is number
    return value.toFixed(2);
}

// ============================================================================
// PART 8: NEVER TYPE & EXHAUSTIVENESS CHECKING
// ============================================================================

/**
 * never type represents values that never occur.
 * Used for exhaustiveness checking in discriminated unions.
 */

export type Status = 'idle' | 'loading' | 'success' | 'error';

/**
 * Handles all status cases with exhaustiveness check.
 */
export function handleStatus(status: Status): string {
    switch (status) {
        case 'idle':
            return 'Waiting...';
        case 'loading':
            return 'Loading...';
        case 'success':
            return 'Done!';
        case 'error':
            return 'Failed!';
        default:
            // If we add a new Status, this will cause compile error
            const _exhaustive: never = status;
            throw new Error(`Unhandled status: ${_exhaustive}`);
    }
}

/**
 * Helper function to assert unreachable code.
 */
export function assertNever(value: never): never {
    throw new Error(`Unexpected value: ${value}`);
}

// ============================================================================
// PART 9: REAL-WORLD EXAMPLE - EVENT SYSTEM
// ============================================================================

/**
 * Event system using discriminated unions.
 * Common pattern in state management (Redux, Zustand, etc.)
 */

export interface LoginEvent {
    type: 'login';
    userId: number;
    timestamp: Date;
}

export interface LogoutEvent {
    type: 'logout';
    userId: number;
    timestamp: Date;
}

export interface PageViewEvent {
    type: 'pageView';
    url: string;
    timestamp: Date;
}

export interface ClickEvent {
    type: 'click';
    elementId: string;
    x: number;
    y: number;
    timestamp: Date;
}

export type AppEvent = LoginEvent | LogoutEvent | PageViewEvent | ClickEvent;

/**
 * Event handler using discriminated union pattern.
 */
export function handleEvent(event: AppEvent): void {
    switch (event.type) {
        case 'login':
            // ✓ event is LoginEvent
            console.log(`User ${event.userId} logged in at ${event.timestamp}`);
            break;

        case 'logout':
            // ✓ event is LogoutEvent
            console.log(`User ${event.userId} logged out at ${event.timestamp}`);
            break;

        case 'pageView':
            // ✓ event is PageViewEvent
            console.log(`Page viewed: ${event.url} at ${event.timestamp}`);
            break;

        case 'click':
            // ✓ event is ClickEvent
            console.log(`Click on ${event.elementId} at (${event.x}, ${event.y})`);
            break;

        default:
            assertNever(event);
    }
}

// ============================================================================
// PART 10: REAL-WORLD EXAMPLE - FORM VALIDATION
// ============================================================================

/**
 * Form field validation using discriminated unions.
 */

export interface ValidField<T> {
    valid: true;
    value: T;
}

export interface InvalidField {
    valid: false;
    errors: string[];
}

export type FieldResult<T> = ValidField<T> | InvalidField;

/**
 * Validates email field.
 */
export function validateEmail(email: string): FieldResult<string> {
    const errors: string[] = [];

    if (!email) {
        errors.push('Email is required');
    }

    if (email && !email.includes('@')) {
        errors.push('Email must contain @');
    }

    if (email && email.length < 5) {
        errors.push('Email is too short');
    }

    if (errors.length > 0) {
        return { valid: false, errors };
    }

    return { valid: true, value: email };
}

/**
 * Validates age field.
 */
export function validateAge(age: number): FieldResult<number> {
    const errors: string[] = [];

    if (age < 0) {
        errors.push('Age cannot be negative');
    }

    if (age > 150) {
        errors.push('Age is unrealistic');
    }

    if (errors.length > 0) {
        return { valid: false, errors };
    }

    return { valid: true, value: age };
}

/**
 * Processes validation result.
 */
export function processFieldResult<T>(result: FieldResult<T>): string {
    if (result.valid) {
        // ✓ result is ValidField<T>
        return `Valid: ${result.value}`;
    }

    // ✓ result is InvalidField
    return `Invalid: ${result.errors.join(', ')}`;
}

// ============================================================================
// PART 11: ADVANCED PATTERNS
// ============================================================================

/**
 * Assertion functions (asserts keyword).
 * TypeScript 3.7+ feature for narrowing in caller scope.
 */
export function assert(condition: unknown, message: string): asserts condition {
    if (!condition) {
        throw new Error(message);
    }
}

export function assertIsString(value: unknown): asserts value is string {
    if (typeof value !== 'string') {
        throw new Error('Value must be string');
    }
}

/**
 * Uses assertion function.
 */
export function processAssertedValue(value: unknown): string {
    assertIsString(value);
    // ✓ After assertion, value is narrowed to string
    return value.toUpperCase();
}

/**
 * Type narrowing with Array.isArray.
 */
export function processArrayOrSingle<T>(value: T | T[]): T[] {
    if (Array.isArray(value)) {
        // ✓ value is T[]
        return value;
    }

    // ✓ value is T
    return [value];
}

/**
 * ============================================================================
 * PERFORMANCE NOTES
 * ============================================================================
 *
 * Type guards are ZERO-COST abstractions!
 *
 * All type checking is erased at compile time:
 * - typeof checks → JavaScript typeof operator
 * - instanceof checks → JavaScript instanceof operator
 * - Custom type guards → Regular JavaScript functions
 * - Discriminated unions → Switch statements
 *
 * No runtime overhead for type safety!
 *
 * Comparison:
 * - Python: Runtime type checking (isinstance) has cost
 * - Java: Instanceof + casting has minor cost
 * - Rust: Zero cost (monomorphization at compile time)
 * - TypeScript: Zero cost (types erased)
 * ============================================================================
 */

/**
 * ============================================================================
 * BEST PRACTICES
 * ============================================================================
 *
 * 1. Prefer discriminated unions over complex type guards
 *    ✓ Use: type Shape = Circle | Rectangle (with "kind" field)
 *    ✗ Avoid: Multiple instanceof checks
 *
 * 2. Use type predicates for reusable guards
 *    ✓ function isUser(x: unknown): x is User { ... }
 *
 * 3. Always handle all cases (exhaustiveness)
 *    ✓ Use: default case with never type
 *
 * 4. Prefer structural checks over instanceof for interfaces
 *    ✓ Check properties exist
 *    ✗ Can't use instanceof on interfaces (they don't exist at runtime)
 *
 * 5. Use assertion functions sparingly
 *    ✓ For invariants that should never fail
 *    ✗ For expected validation (use Result type instead)
 *
 * 6. Leverage control flow analysis
 *    ✓ Early returns narrow types automatically
 *    ✓ TypeScript tracks narrowing through conditionals
 * ============================================================================
 */
