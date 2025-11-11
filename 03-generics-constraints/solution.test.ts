/**
 * ============================================================================
 * TESTS: PROJECT 03 - GENERICS & CONSTRAINTS
 * ============================================================================
 */

import {
    identity,
    getFirst,
    getLast,
    makePair,
    getProperty,
    setProperty,
    getLength,
    findByProperty,
    Stack,
    Queue,
    LRUCache,
    success,
    failure,
    ApiClient,
    FormValidator,
} from './solution';

// ============================================================================
// PART 1: GENERIC FUNCTIONS
// ============================================================================

describe('Generic Functions', () => {
    describe('identity', () => {
        it('should return the same value with preserved type', () => {
            expect(identity(42)).toBe(42);
            expect(identity("hello")).toBe("hello");
            expect(identity(true)).toBe(true);
        });

        it('should preserve complex types', () => {
            const obj = { id: 1, name: "Alice" };
            const result = identity(obj);
            expect(result).toBe(obj);
            expect(result).toEqual({ id: 1, name: "Alice" });
        });

        it('should work with arrays', () => {
            const arr = [1, 2, 3];
            const result = identity(arr);
            expect(result).toBe(arr);
        });
    });

    describe('getFirst', () => {
        it('should return first element of non-empty array', () => {
            expect(getFirst([1, 2, 3])).toBe(1);
            expect(getFirst(["a", "b", "c"])).toBe("a");
        });

        it('should return undefined for empty array', () => {
            expect(getFirst([])).toBeUndefined();
        });

        it('should preserve element type', () => {
            const result = getFirst([{ id: 1 }, { id: 2 }]);
            expect(result).toEqual({ id: 1 });
        });
    });

    describe('getLast', () => {
        it('should return last element', () => {
            expect(getLast([1, 2, 3])).toBe(3);
            expect(getLast(["a", "b", "c"])).toBe("c");
        });

        it('should return undefined for empty array', () => {
            expect(getLast([])).toBeUndefined();
        });
    });

    describe('makePair', () => {
        it('should create tuple from two values', () => {
            const pair1 = makePair(42, "hello");
            expect(pair1).toEqual([42, "hello"]);

            const pair2 = makePair(true, [1, 2, 3]);
            expect(pair2).toEqual([true, [1, 2, 3]]);
        });

        it('should preserve different types', () => {
            const pair = makePair("age", 30);
            expect(pair[0]).toBe("age");
            expect(pair[1]).toBe(30);
        });
    });
});

// ============================================================================
// PART 2: GENERIC CONSTRAINTS
// ============================================================================

describe('Generic Constraints', () => {
    describe('getProperty', () => {
        it('should get property from object', () => {
            const user = { id: 1, name: "Alice", age: 30 };
            expect(getProperty(user, "name")).toBe("Alice");
            expect(getProperty(user, "age")).toBe(30);
            expect(getProperty(user, "id")).toBe(1);
        });

        it('should work with nested objects', () => {
            const data = { user: { name: "Bob" }, count: 5 };
            expect(getProperty(data, "count")).toBe(5);
            expect(getProperty(data, "user")).toEqual({ name: "Bob" });
        });
    });

    describe('setProperty', () => {
        it('should set property on object', () => {
            const user = { id: 1, name: "Alice", age: 30 };
            setProperty(user, "name", "Bob");
            expect(user.name).toBe("Bob");

            setProperty(user, "age", 25);
            expect(user.age).toBe(25);
        });
    });

    describe('getLength', () => {
        it('should get length of string', () => {
            expect(getLength("hello")).toBe(5);
            expect(getLength("")).toBe(0);
        });

        it('should get length of array', () => {
            expect(getLength([1, 2, 3])).toBe(3);
            expect(getLength([])).toBe(0);
        });

        it('should get length of object with length property', () => {
            expect(getLength({ length: 10 })).toBe(10);
        });
    });

    describe('findByProperty', () => {
        it('should find element by property', () => {
            const users = [
                { id: 1, name: "Alice" },
                { id: 2, name: "Bob" },
                { id: 3, name: "Charlie" }
            ];

            const result = findByProperty(users, "name", "Bob");
            expect(result).toEqual({ id: 2, name: "Bob" });
        });

        it('should return undefined if not found', () => {
            const users = [{ id: 1, name: "Alice" }];
            const result = findByProperty(users, "name", "Bob");
            expect(result).toBeUndefined();
        });
    });
});

// ============================================================================
// PART 3: GENERIC CLASSES
// ============================================================================

describe('Generic Classes', () => {
    describe('Stack', () => {
        let stack: Stack<number>;

        beforeEach(() => {
            stack = new Stack<number>();
        });

        it('should start empty', () => {
            expect(stack.isEmpty()).toBe(true);
            expect(stack.size()).toBe(0);
        });

        it('should push and pop elements (LIFO)', () => {
            stack.push(1);
            stack.push(2);
            stack.push(3);

            expect(stack.size()).toBe(3);
            expect(stack.pop()).toBe(3);
            expect(stack.pop()).toBe(2);
            expect(stack.pop()).toBe(1);
            expect(stack.isEmpty()).toBe(true);
        });

        it('should peek without removing', () => {
            stack.push(1);
            stack.push(2);

            expect(stack.peek()).toBe(2);
            expect(stack.size()).toBe(2);
            expect(stack.peek()).toBe(2);
        });

        it('should return undefined when popping empty stack', () => {
            expect(stack.pop()).toBeUndefined();
        });

        it('should clear all elements', () => {
            stack.push(1);
            stack.push(2);
            stack.clear();

            expect(stack.isEmpty()).toBe(true);
            expect(stack.size()).toBe(0);
        });

        it('should convert to array', () => {
            stack.push(1);
            stack.push(2);
            stack.push(3);

            expect(stack.toArray()).toEqual([1, 2, 3]);
        });

        it('should work with different types', () => {
            const stringStack = new Stack<string>();
            stringStack.push("hello");
            stringStack.push("world");

            expect(stringStack.pop()).toBe("world");
            expect(stringStack.pop()).toBe("hello");
        });
    });

    describe('Queue', () => {
        let queue: Queue<string>;

        beforeEach(() => {
            queue = new Queue<string>();
        });

        it('should start empty', () => {
            expect(queue.isEmpty()).toBe(true);
            expect(queue.size()).toBe(0);
        });

        it('should enqueue and dequeue elements (FIFO)', () => {
            queue.enqueue("first");
            queue.enqueue("second");
            queue.enqueue("third");

            expect(queue.size()).toBe(3);
            expect(queue.dequeue()).toBe("first");
            expect(queue.dequeue()).toBe("second");
            expect(queue.dequeue()).toBe("third");
            expect(queue.isEmpty()).toBe(true);
        });

        it('should peek without removing', () => {
            queue.enqueue("first");
            queue.enqueue("second");

            expect(queue.peek()).toBe("first");
            expect(queue.size()).toBe(2);
        });

        it('should return undefined when dequeuing empty queue', () => {
            expect(queue.dequeue()).toBeUndefined();
        });
    });

    describe('LRUCache', () => {
        let cache: LRUCache<string, number>;

        beforeEach(() => {
            cache = new LRUCache<string, number>(3);
        });

        it('should store and retrieve values', () => {
            cache.set("a", 1);
            cache.set("b", 2);

            expect(cache.get("a")).toBe(1);
            expect(cache.get("b")).toBe(2);
        });

        it('should return undefined for non-existent keys', () => {
            expect(cache.get("nonexistent")).toBeUndefined();
        });

        it('should evict LRU item when capacity exceeded', () => {
            cache.set("a", 1);
            cache.set("b", 2);
            cache.set("c", 3);
            cache.set("d", 4); // Should evict "a"

            expect(cache.get("a")).toBeUndefined();
            expect(cache.get("b")).toBe(2);
            expect(cache.get("c")).toBe(3);
            expect(cache.get("d")).toBe(4);
        });

        it('should update LRU order on access', () => {
            cache.set("a", 1);
            cache.set("b", 2);
            cache.set("c", 3);

            cache.get("a"); // Makes "a" most recently used

            cache.set("d", 4); // Should evict "b" (not "a")

            expect(cache.get("a")).toBe(1);
            expect(cache.get("b")).toBeUndefined();
            expect(cache.get("c")).toBe(3);
            expect(cache.get("d")).toBe(4);
        });

        it('should handle updates to existing keys', () => {
            cache.set("a", 1);
            cache.set("a", 10);

            expect(cache.get("a")).toBe(10);
            expect(cache.size()).toBe(1);
        });
    });
});

// ============================================================================
// PART 4: REAL-WORLD EXAMPLES
// ============================================================================

describe('Real-World Examples', () => {
    describe('Result type', () => {
        it('should create success result', () => {
            const result = success(42);
            expect(result.success).toBe(true);
            if (result.success) {
                expect(result.value).toBe(42);
            }
        });

        it('should create failure result', () => {
            const result = failure(new Error("Something went wrong"));
            expect(result.success).toBe(false);
            if (!result.success) {
                expect(result.error).toBeInstanceOf(Error);
            }
        });
    });

    describe('FormValidator', () => {
        interface LoginForm {
            email: string;
            password: string;
        }

        it('should validate form data', () => {
            const validator = new FormValidator<LoginForm>();

            validator
                .addRule('email', (val) => val.includes('@'))
                .addRule('password', (val) => val.length >= 6);

            const validData = {
                email: 'user@example.com',
                password: 'secret123'
            };

            const result = validator.validate(validData);
            expect(result.valid).toBe(true);
            expect(Object.keys(result.errors).length).toBe(0);
        });

        it('should return errors for invalid data', () => {
            const validator = new FormValidator<LoginForm>();

            validator
                .addRule('email', (val) => val.includes('@'))
                .addRule('password', (val) => val.length >= 6);

            const invalidData = {
                email: 'invalid-email',
                password: '123'
            };

            const result = validator.validate(invalidData);
            expect(result.valid).toBe(false);
            expect(result.errors.email).toBeDefined();
            expect(result.errors.password).toBeDefined();
        });

        it('should handle partial validation', () => {
            const validator = new FormValidator<LoginForm>();
            validator.addRule('email', (val) => val.includes('@'));

            const data = {
                email: 'invalid',
                password: 'anything'
            };

            const result = validator.validate(data);
            expect(result.valid).toBe(false);
            expect(result.errors.email).toBeDefined();
            expect(result.errors.password).toBeUndefined();
        });
    });
});

// ============================================================================
// INTEGRATION TESTS
// ============================================================================

describe('Integration: Generics & Constraints', () => {
    it('should work with complex nested generics', () => {
        const stack = new Stack<Stack<number>>();
        const innerStack = new Stack<number>();

        innerStack.push(1);
        innerStack.push(2);

        stack.push(innerStack);

        const popped = stack.pop();
        expect(popped).toBe(innerStack);
        expect(popped?.pop()).toBe(2);
    });

    it('should handle generic data structures with objects', () => {
        interface User {
            id: number;
            name: string;
        }

        const queue = new Queue<User>();
        queue.enqueue({ id: 1, name: "Alice" });
        queue.enqueue({ id: 2, name: "Bob" });

        const first = queue.dequeue();
        expect(first).toEqual({ id: 1, name: "Alice" });
    });

    it('should combine multiple generic utilities', () => {
        interface Product {
            id: number;
            name: string;
            price: number;
        }

        const products: Product[] = [
            { id: 1, name: "Laptop", price: 999 },
            { id: 2, name: "Mouse", price: 25 },
            { id: 3, name: "Keyboard", price: 75 }
        ];

        const found = findByProperty(products, "name", "Mouse");
        expect(found).toBeDefined();

        if (found) {
            const price = getProperty(found, "price");
            expect(price).toBe(25);
        }
    });
});

// ============================================================================
// PERFORMANCE TESTS
// ============================================================================

describe('Performance', () => {
    it('should have zero runtime overhead for generics', () => {
        const iterations = 10000;
        const stack = new Stack<number>();

        const start = Date.now();

        for (let i = 0; i < iterations; i++) {
            stack.push(i);
        }

        for (let i = 0; i < iterations; i++) {
            stack.pop();
        }

        const end = Date.now();
        const timePerOp = (end - start) / (iterations * 2);

        // Each operation should be very fast
        expect(timePerOp).toBeLessThan(0.01);
    });
});
