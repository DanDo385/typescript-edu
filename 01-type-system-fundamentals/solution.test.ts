/**
 * ============================================================================
 * TESTS: PROJECT 01 - TYPE SYSTEM FUNDAMENTALS
 * ============================================================================
 *
 * This test suite comprehensively tests all functions and demonstrates
 * TypeScript's type system capabilities.
 *
 * TESTING STRATEGY:
 * 1. Happy path tests (expected usage)
 * 2. Edge case tests (boundary conditions)
 * 3. Type tests (compile-time type checking)
 * 4. Error handling tests
 *
 * RUN TESTS:
 * ```bash
 * npm test 01-type-system-fundamentals
 * ```
 *
 * RUN WITH COVERAGE:
 * ```bash
 * npm test -- --coverage 01-type-system-fundamentals
 * ```
 * ============================================================================
 */

import {
    inferenceDemo,
    primitivesDemo,
    ID,
    Status,
    processID,
    getStatusMessage,
    Person,
    Employee,
    Staff,
    createStaff,
} from './solution';

// ============================================================================
// PART 1: TYPE INFERENCE TESTS
// ============================================================================

describe('inferenceDemo', () => {
    it('should demonstrate type inference for primitives', () => {
        const result = inferenceDemo();

        // Test inferred number
        expect(typeof result.inferred).toBe('number');
        expect(result.inferred).toBe(0);

        // Test literal type
        expect(result.literal).toBe(3.14159);

        // Test string inference
        expect(typeof result.message).toBe('string');

        // Test greeting literal
        expect(result.greeting).toBe("Hello");
    });

    it('should demonstrate type inference for arrays', () => {
        const result = inferenceDemo();

        // Test number array
        expect(Array.isArray(result.numbers)).toBe(true);
        expect(result.numbers).toEqual([1, 2, 3]);
        expect(result.numbers.every(n => typeof n === 'number')).toBe(true);
    });

    it('should demonstrate type inference for objects', () => {
        const result = inferenceDemo();

        // Test object structure
        expect(result.user).toEqual({
            name: "Alice",
            age: 25
        });

        expect(typeof result.user.name).toBe('string');
        expect(typeof result.user.age).toBe('number');
    });

    // TYPE TEST: Compile-time type checking
    it('should have correct inferred types (compile-time check)', () => {
        const result = inferenceDemo();

        // These assignments prove TypeScript inferred the correct types
        const inferredNum: number = result.inferred;
        const literalNum: 3.14159 = result.literal;
        const msg: string = result.message;
        const greet: "Hello" = result.greeting;
        const nums: number[] = result.numbers;
        const usr: { name: string; age: number } = result.user;

        // Type assertions to satisfy linter (these prove types are correct)
        expect(inferredNum).toBeDefined();
        expect(literalNum).toBeDefined();
        expect(msg).toBeDefined();
        expect(greet).toBeDefined();
        expect(nums).toBeDefined();
        expect(usr).toBeDefined();
    });
});

// ============================================================================
// PART 2: PRIMITIVE TYPES TESTS
// ============================================================================

describe('primitivesDemo', () => {
    it('should demonstrate all primitive number types', () => {
        const result = primitivesDemo();

        expect(result.age).toBe(25);
        expect(typeof result.age).toBe('number');

        expect(result.price).toBe(99.99);
        expect(typeof result.price).toBe('number');
    });

    it('should demonstrate string types', () => {
        const result = primitivesDemo();

        expect(result.name).toBe("Alice");
        expect(typeof result.name).toBe('string');

        expect(result.greeting).toBe('Hello');
        expect(typeof result.greeting).toBe('string');
    });

    it('should demonstrate boolean types', () => {
        const result = primitivesDemo();

        expect(result.isActive).toBe(true);
        expect(typeof result.isActive).toBe('boolean');
    });

    it('should demonstrate null and undefined', () => {
        const result = primitivesDemo();

        expect(result.nothing).toBe(null);
        expect(result.nothing).toBeNull();

        expect(result.notDefined).toBe(undefined);
        expect(result.notDefined).toBeUndefined();
    });

    it('should demonstrate symbol type', () => {
        const result = primitivesDemo();

        expect(typeof result.id).toBe('symbol');

        // Symbols are unique
        const anotherSymbol = Symbol("unique");
        expect(result.id).not.toBe(anotherSymbol);
    });

    it('should demonstrate bigint type', () => {
        const result = primitivesDemo();

        expect(typeof result.bigNumber).toBe('bigint');
        expect(result.bigNumber).toBe(9007199254740991n);
    });

    // TYPE TEST: All primitives have correct types
    it('should have correct primitive types (compile-time check)', () => {
        const result = primitivesDemo();

        const age: number = result.age;
        const name: string = result.name;
        const isActive: boolean = result.isActive;
        const nothing: null = result.nothing;
        const notDefined: undefined = result.notDefined;
        const id: symbol = result.id;
        const bigNumber: bigint = result.bigNumber;

        // Satisfy linter
        expect(age).toBeDefined();
        expect(name).toBeDefined();
        expect(isActive).toBeDefined();
        expect(nothing).toBeNull();
        expect(notDefined).toBeUndefined();
        expect(id).toBeDefined();
        expect(bigNumber).toBeDefined();
    });
});

// ============================================================================
// PART 3: UNION TYPES TESTS
// ============================================================================

describe('Union Types', () => {
    describe('ID type', () => {
        it('should accept string IDs', () => {
            const stringId: ID = "abc-123";
            expect(typeof stringId).toBe('string');
            expect(stringId).toBe("abc-123");
        });

        it('should accept number IDs', () => {
            const numberId: ID = 42;
            expect(typeof numberId).toBe('number');
            expect(numberId).toBe(42);
        });

        // TYPE TEST: ID type should not accept other types
        // Uncommenting these should cause compile errors:
        // const boolId: ID = true;        // ❌ Error
        // const objId: ID = {};           // ❌ Error
        // const arrId: ID = [];           // ❌ Error
    });

    describe('Status type', () => {
        it('should accept valid status literals', () => {
            const pending: Status = "pending";
            const approved: Status = "approved";
            const rejected: Status = "rejected";

            expect(pending).toBe("pending");
            expect(approved).toBe("approved");
            expect(rejected).toBe("rejected");
        });

        // TYPE TEST: Status should not accept invalid literals
        // Uncommenting this should cause compile error:
        // const invalid: Status = "completed"; // ❌ Error
    });

    describe('processID', () => {
        it('should process string IDs correctly', () => {
            const result = processID("abc-123");
            expect(result).toBe("ABC-123");
        });

        it('should process number IDs correctly', () => {
            const result = processID(42);
            expect(result).toBe("42");
        });

        it('should handle special cases for strings', () => {
            expect(processID("")).toBe("");
            expect(processID("test")).toBe("TEST");
            expect(processID("hello-world")).toBe("HELLO-WORLD");
        });

        it('should handle special cases for numbers', () => {
            expect(processID(0)).toBe("0");
            expect(processID(-1)).toBe("-1");
            expect(processID(999999)).toBe("999999");
        });
    });

    describe('getStatusMessage', () => {
        it('should return correct message for pending status', () => {
            const message = getStatusMessage("pending");
            expect(message).toBe("Your request is being reviewed");
        });

        it('should return correct message for approved status', () => {
            const message = getStatusMessage("approved");
            expect(message).toBe("Your request has been approved!");
        });

        it('should return correct message for rejected status', () => {
            const message = getStatusMessage("rejected");
            expect(message).toBe("Your request has been rejected");
        });

        // All cases are covered by the switch statement
        // TypeScript ensures exhaustiveness at compile time
    });
});

// ============================================================================
// PART 4: INTERSECTION TYPES TESTS
// ============================================================================

describe('Intersection Types', () => {
    describe('Person type', () => {
        it('should accept valid person objects', () => {
            const person: Person = {
                name: "Alice",
                age: 30
            };

            expect(person.name).toBe("Alice");
            expect(person.age).toBe(30);
        });

        // TYPE TEST: Person requires both properties
        // Uncommenting these should cause compile errors:
        // const incomplete: Person = { name: "Alice" }; // ❌ Error: missing age
        // const extra: Person = { name: "Alice", age: 30, email: "..." }; // ⚠️  Excess property
    });

    describe('Employee type', () => {
        it('should accept valid employee objects', () => {
            const employee: Employee = {
                employeeId: 12345,
                department: "Engineering"
            };

            expect(employee.employeeId).toBe(12345);
            expect(employee.department).toBe("Engineering");
        });
    });

    describe('Staff type (intersection)', () => {
        it('should require all properties from Person and Employee', () => {
            const staff: Staff = {
                name: "Alice",
                age: 30,
                employeeId: 12345,
                department: "Engineering"
            };

            expect(staff.name).toBe("Alice");
            expect(staff.age).toBe(30);
            expect(staff.employeeId).toBe(12345);
            expect(staff.department).toBe("Engineering");
        });

        // TYPE TEST: Staff requires ALL properties
        // Uncommenting these should cause compile errors:
        // const incomplete: Staff = { name: "Alice", age: 30 }; // ❌ Error: missing Employee properties
        // const incomplete2: Staff = { employeeId: 123, department: "Eng" }; // ❌ Error: missing Person properties
    });

    describe('createStaff', () => {
        it('should combine person and employee into staff', () => {
            const person: Person = {
                name: "Alice",
                age: 30
            };

            const employee: Employee = {
                employeeId: 12345,
                department: "Engineering"
            };

            const staff = createStaff(person, employee);

            expect(staff).toEqual({
                name: "Alice",
                age: 30,
                employeeId: 12345,
                department: "Engineering"
            });
        });

        it('should create staff with different values', () => {
            const staff = createStaff(
                { name: "Bob", age: 25 },
                { employeeId: 54321, department: "Marketing" }
            );

            expect(staff.name).toBe("Bob");
            expect(staff.age).toBe(25);
            expect(staff.employeeId).toBe(54321);
            expect(staff.department).toBe("Marketing");
        });

        it('should handle edge cases', () => {
            const staff = createStaff(
                { name: "", age: 0 },
                { employeeId: 0, department: "" }
            );

            expect(staff.name).toBe("");
            expect(staff.age).toBe(0);
            expect(staff.employeeId).toBe(0);
            expect(staff.department).toBe("");
        });

        // TYPE TEST: Return type is Staff (has all properties)
        it('should have correct return type (compile-time check)', () => {
            const staff = createStaff(
                { name: "Alice", age: 30 },
                { employeeId: 12345, department: "Engineering" }
            );

            // These assignments prove the return type is correct
            const s: Staff = staff;
            const name: string = staff.name;
            const age: number = staff.age;
            const empId: number = staff.employeeId;
            const dept: string = staff.department;

            expect(s).toBeDefined();
            expect(name).toBeDefined();
            expect(age).toBeDefined();
            expect(empId).toBeDefined();
            expect(dept).toBeDefined();
        });
    });
});

// ============================================================================
// PERFORMANCE TESTS (OPTIONAL)
// ============================================================================

describe('Performance Characteristics', () => {
    it('should have zero runtime overhead for type checking', () => {
        // Measure time for function calls
        const iterations = 10000;
        const start = Date.now();

        for (let i = 0; i < iterations; i++) {
            processID(i);
            processID(`id-${i}`);
        }

        const end = Date.now();
        const timePerCall = (end - start) / (iterations * 2);

        // Each call should be extremely fast (<0.01ms)
        // This proves types have zero runtime cost
        expect(timePerCall).toBeLessThan(0.1);
    });

    it('should have efficient object spreading for createStaff', () => {
        const person = { name: "Alice", age: 30 };
        const employee = { employeeId: 12345, department: "Engineering" };

        const iterations = 10000;
        const start = Date.now();

        for (let i = 0; i < iterations; i++) {
            createStaff(person, employee);
        }

        const end = Date.now();
        const timePerCall = (end - start) / iterations;

        // Object spreading should be very fast
        expect(timePerCall).toBeLessThan(0.01);
    });
});

// ============================================================================
// INTEGRATION TESTS
// ============================================================================

describe('Integration: Type System Fundamentals', () => {
    it('should work together: union types + intersection types', () => {
        // Create staff with ID that can be string or number
        type StaffWithID = Staff & { id: ID };

        const staff: StaffWithID = {
            id: "emp-123",        // Union type (string | number)
            name: "Alice",         // From Person
            age: 30,              // From Person
            employeeId: 12345,    // From Employee
            department: "Engineering" // From Employee
        };

        expect(staff.id).toBe("emp-123");
        expect(staff.name).toBe("Alice");

        // Can change ID to number
        staff.id = 456;
        expect(staff.id).toBe(456);
    });

    it('should demonstrate complete type safety', () => {
        // Union type
        let status: Status = "pending";
        expect(getStatusMessage(status)).toContain("reviewed");

        status = "approved";
        expect(getStatusMessage(status)).toContain("approved");

        // Intersection type
        const staff = createStaff(
            { name: "Bob", age: 25 },
            { employeeId: 54321, department: "Sales" }
        );

        expect(staff).toHaveProperty('name');
        expect(staff).toHaveProperty('age');
        expect(staff).toHaveProperty('employeeId');
        expect(staff).toHaveProperty('department');
    });
});
