/**
 * ============================================================================
 * TESTS: PROJECT 02 - ADVANCED TYPES
 * ============================================================================
 *
 * These tests validate advanced type system features.
 * Many tests are compile-time checks (type assertions).
 *
 * RUN TESTS:
 * ```bash
 * npm test 02-advanced-types
 * ```
 * ============================================================================
 */

import {
    MyPartial,
    MyRequired,
    MyReadonly,
    MyPick,
    MyOmit,
    MyRecord,
    IsString,
    MyExclude,
    MyExtract,
    MyNonNullable,
    MyReturnType,
    MyParameters,
    UnwrapPromise,
    ArrayElement,
} from './solution';

// ============================================================================
// TEST TYPES (used for testing)
// ============================================================================

interface TestUser {
    id: number;
    name: string;
    email: string;
    age: number;
}

interface OptionalUser {
    id?: number;
    name?: string;
}

// ============================================================================
// PART 1: MAPPED TYPES TESTS
// ============================================================================

describe('Mapped Types', () => {
    describe('MyPartial', () => {
        it('should make all properties optional', () => {
            type PartialUser = MyPartial<TestUser>;

            // All properties should be optional
            const user1: PartialUser = {};
            const user2: PartialUser = { id: 1 };
            const user3: PartialUser = { id: 1, name: "Alice" };
            const user4: PartialUser = { id: 1, name: "Alice", email: "a@example.com", age: 30 };

            expect(user1).toBeDefined();
            expect(user2).toBeDefined();
            expect(user3).toBeDefined();
            expect(user4).toBeDefined();
        });

        // TYPE TEST: Compile-time validation
        it('should have correct types (compile-time)', () => {
            type PartialUser = MyPartial<TestUser>;

            const user: PartialUser = { id: 1 };

            // These should not cause compile errors
            const id: number | undefined = user.id;
            const name: string | undefined = user.name;

            expect(id).toBeDefined();
            expect(name).toBeUndefined();
        });
    });

    describe('MyRequired', () => {
        it('should make all properties required', () => {
            type RequiredUser = MyRequired<OptionalUser>;

            // Must have all properties
            const user: RequiredUser = {
                id: 1,
                name: "Alice"
            };

            expect(user.id).toBe(1);
            expect(user.name).toBe("Alice");
        });

        // TYPE TEST: This should cause compile error if uncommented
        // it('should require all properties', () => {
        //     type RequiredUser = MyRequired<OptionalUser>;
        //     const user: RequiredUser = { id: 1 }; // ❌ Error: missing 'name'
        // });
    });

    describe('MyReadonly', () => {
        it('should make all properties readonly', () => {
            type ReadonlyUser = MyReadonly<TestUser>;

            const user: ReadonlyUser = {
                id: 1,
                name: "Alice",
                email: "alice@example.com",
                age: 30
            };

            expect(user.id).toBe(1);
            expect(user.name).toBe("Alice");

            // TYPE TEST: This should cause compile error if uncommented
            // user.name = "Bob"; // ❌ Error: Cannot assign to 'name' because it is a read-only property
        });
    });

    describe('MyPick', () => {
        it('should pick specific properties', () => {
            type UserPreview = MyPick<TestUser, 'id' | 'name'>;

            const preview: UserPreview = {
                id: 1,
                name: "Alice"
            };

            expect(preview.id).toBe(1);
            expect(preview.name).toBe("Alice");

            // TYPE TEST: These properties should not exist
            // preview.email; // ❌ Error: Property 'email' does not exist
            // preview.age;   // ❌ Error: Property 'age' does not exist
        });

        it('should work with single property', () => {
            type IdOnly = MyPick<TestUser, 'id'>;

            const obj: IdOnly = { id: 1 };

            expect(obj.id).toBe(1);
        });
    });

    describe('MyOmit', () => {
        it('should omit specific properties', () => {
            type UserWithoutEmail = MyOmit<TestUser, 'email'>;

            const user: UserWithoutEmail = {
                id: 1,
                name: "Alice",
                age: 30
            };

            expect(user.id).toBe(1);
            expect(user.name).toBe("Alice");
            expect(user.age).toBe(30);

            // TYPE TEST: email should not exist
            // user.email; // ❌ Error: Property 'email' does not exist
        });

        it('should omit multiple properties', () => {
            type UserPublic = MyOmit<TestUser, 'email' | 'age'>;

            const user: UserPublic = {
                id: 1,
                name: "Alice"
            };

            expect(user.id).toBe(1);
            expect(user.name).toBe("Alice");
        });
    });

    describe('MyRecord', () => {
        it('should create object type with specific keys', () => {
            type Roles = 'admin' | 'user' | 'guest';
            type Permissions = MyRecord<Roles, boolean>;

            const permissions: Permissions = {
                admin: true,
                user: true,
                guest: false
            };

            expect(permissions.admin).toBe(true);
            expect(permissions.user).toBe(true);
            expect(permissions.guest).toBe(false);
        });

        it('should work with number keys', () => {
            type StatusCodes = MyRecord<200 | 404 | 500, string>;

            const messages: StatusCodes = {
                200: "OK",
                404: "Not Found",
                500: "Internal Server Error"
            };

            expect(messages[200]).toBe("OK");
            expect(messages[404]).toBe("Not Found");
            expect(messages[500]).toBe("Internal Server Error");
        });
    });
});

// ============================================================================
// PART 2: CONDITIONAL TYPES TESTS
// ============================================================================

describe('Conditional Types', () => {
    describe('IsString', () => {
        it('should return true for string types', () => {
            type Test1 = IsString<string>;
            type Test2 = IsString<'hello'>;

            const t1: Test1 = true;
            const t2: Test2 = true;

            expect(t1).toBe(true);
            expect(t2).toBe(true);
        });

        it('should return false for non-string types', () => {
            type Test1 = IsString<number>;
            type Test2 = IsString<boolean>;

            const t1: Test1 = false;
            const t2: Test2 = false;

            expect(t1).toBe(false);
            expect(t2).toBe(false);
        });
    });

    describe('MyExclude', () => {
        it('should exclude types from union', () => {
            type T1 = MyExclude<'a' | 'b' | 'c', 'a'>;
            type T2 = MyExclude<string | number | boolean, string>;

            const t1a: T1 = 'b';
            const t1b: T1 = 'c';
            // const t1c: T1 = 'a'; // ❌ Error: Type '"a"' is not assignable

            const t2a: T2 = 42;
            const t2b: T2 = true;
            // const t2c: T2 = "hello"; // ❌ Error: Type 'string' is not assignable

            expect(t1a).toBe('b');
            expect(t1b).toBe('c');
            expect(t2a).toBe(42);
            expect(t2b).toBe(true);
        });

        it('should return never when excluding all types', () => {
            type Empty = MyExclude<'a', 'a'>;

            // Cannot create value of type never
            // const x: Empty = 'a'; // ❌ Error
        });
    });

    describe('MyExtract', () => {
        it('should extract types from union', () => {
            type T1 = MyExtract<'a' | 'b' | 'c', 'a' | 'b'>;
            type T2 = MyExtract<string | number, string>;

            const t1a: T1 = 'a';
            const t1b: T1 = 'b';
            // const t1c: T1 = 'c'; // ❌ Error: Type '"c"' is not assignable

            const t2: T2 = "hello";
            // const t2b: T2 = 42; // ❌ Error: Type 'number' is not assignable

            expect(t1a).toBe('a');
            expect(t1b).toBe('b');
            expect(t2).toBe("hello");
        });
    });

    describe('MyNonNullable', () => {
        it('should remove null and undefined', () => {
            type T1 = MyNonNullable<string | null | undefined>;
            type T2 = MyNonNullable<number | null>;

            const t1: T1 = "hello";
            const t2: T2 = 42;

            // These should cause compile errors:
            // const t1b: T1 = null;      // ❌ Error
            // const t1c: T1 = undefined; // ❌ Error
            // const t2b: T2 = null;      // ❌ Error

            expect(t1).toBe("hello");
            expect(t2).toBe(42);
        });

        it('should preserve non-nullable types', () => {
            type T = MyNonNullable<string>;

            const t: T = "hello";

            expect(t).toBe("hello");
        });
    });
});

// ============================================================================
// PART 3: INFER KEYWORD TESTS
// ============================================================================

describe('Infer Keyword', () => {
    describe('MyReturnType', () => {
        it('should extract function return type', () => {
            function getUser() {
                return { id: 1, name: "Alice" };
            }

            function getNumber() {
                return 42;
            }

            type UserType = MyReturnType<typeof getUser>;
            type NumberType = MyReturnType<typeof getNumber>;

            const user: UserType = { id: 2, name: "Bob" };
            const num: NumberType = 100;

            expect(user.id).toBe(2);
            expect(user.name).toBe("Bob");
            expect(num).toBe(100);
        });

        it('should work with explicit function types', () => {
            type Func = () => string;
            type Return = MyReturnType<Func>;

            const result: Return = "hello";

            expect(result).toBe("hello");
        });

        it('should return never for non-function types', () => {
            type T = MyReturnType<string>;

            // Cannot create value of type never
            // const x: T = anything; // ❌ Error
        });
    });

    describe('MyParameters', () => {
        it('should extract function parameters as tuple', () => {
            function greet(name: string, age: number) {
                return `Hello, ${name}! Age: ${age}`;
            }

            type Params = MyParameters<typeof greet>;

            const params: Params = ["Alice", 30];

            expect(params[0]).toBe("Alice");
            expect(params[1]).toBe(30);
        });

        it('should handle functions with no parameters', () => {
            function noParams() {
                return "hello";
            }

            type Params = MyParameters<typeof noParams>;

            const params: Params = [];

            expect(params.length).toBe(0);
        });
    });

    describe('UnwrapPromise', () => {
        it('should unwrap Promise types', () => {
            type T1 = UnwrapPromise<Promise<string>>;
            type T2 = UnwrapPromise<Promise<number>>;

            const s: T1 = "hello";
            const n: T2 = 42;

            expect(s).toBe("hello");
            expect(n).toBe(42);
        });

        it('should return original type for non-Promise', () => {
            type T = UnwrapPromise<string>;

            const s: T = "hello";

            expect(s).toBe("hello");
        });

        it('should work with async functions', async () => {
            async function fetchUser() {
                return { id: 1, name: "Alice" };
            }

            type User = UnwrapPromise<ReturnType<typeof fetchUser>>;

            const user: User = { id: 2, name: "Bob" };

            expect(user.id).toBe(2);
            expect(user.name).toBe("Bob");
        });
    });

    describe('ArrayElement', () => {
        it('should extract array element type', () => {
            type T1 = ArrayElement<string[]>;
            type T2 = ArrayElement<Array<number>>;

            const s: T1 = "hello";
            const n: T2 = 42;

            expect(s).toBe("hello");
            expect(n).toBe(42);
        });

        it('should handle tuple types', () => {
            type Tuple = [string, number, boolean];
            type Element = ArrayElement<Tuple>;

            // Union of all tuple element types
            const e1: Element = "hello";
            const e2: Element = 42;
            const e3: Element = true;

            expect(e1).toBe("hello");
            expect(e2).toBe(42);
            expect(e3).toBe(true);
        });
    });
});

// ============================================================================
// INTEGRATION TESTS
// ============================================================================

describe('Integration: Advanced Types', () => {
    it('should compose multiple type transformations', () => {
        // Start with a user type
        type User = {
            id: number;
            name: string;
            email: string;
            password: string;
        };

        // Make all fields optional
        type PartialUser = MyPartial<User>;

        // Pick only public fields
        type UserPublic = MyOmit<User, 'password'>;

        // Pick and make readonly
        type UserPreview = MyReadonly<MyPick<User, 'id' | 'name'>>;

        const partial: PartialUser = { id: 1 };
        const publicUser: UserPublic = { id: 1, name: "Alice", email: "a@example.com" };
        const preview: UserPreview = { id: 1, name: "Alice" };

        expect(partial.id).toBe(1);
        expect(publicUser.email).toBe("a@example.com");
        expect(preview.name).toBe("Alice");

        // preview.name = "Bob"; // ❌ Error: readonly
    });

    it('should work with conditional types and mapped types', () => {
        type User = {
            id: number;
            name: string | null;
            email: string | undefined;
        };

        // Make all fields non-nullable
        type NonNullableUser = {
            [K in keyof User]: MyNonNullable<User[K]>;
        };

        const user: NonNullableUser = {
            id: 1,
            name: "Alice",
            email: "alice@example.com"
        };

        expect(user.name).toBe("Alice");
        expect(user.email).toBe("alice@example.com");

        // user.name = null; // ❌ Error: null not assignable
    });
});

// ============================================================================
// PERFORMANCE TESTS
// ============================================================================

describe('Performance', () => {
    it('should have zero runtime overhead', () => {
        // These type transformations happen at compile time only
        // The generated JavaScript should be identical to untyped code

        type User = { id: number; name: string };
        type PartialUser = MyPartial<User>;
        type ReadonlyUser = MyReadonly<User>;

        const user1: User = { id: 1, name: "Alice" };
        const user2: PartialUser = { id: 2 };
        const user3: ReadonlyUser = { id: 3, name: "Bob" };

        // Runtime operations are exactly the same
        expect(typeof user1).toBe('object');
        expect(typeof user2).toBe('object');
        expect(typeof user3).toBe('object');

        // No extra properties or overhead
        expect(Object.keys(user1).length).toBe(2);
        expect(Object.keys(user2).length).toBe(1);
        expect(Object.keys(user3).length).toBe(2);
    });
});
