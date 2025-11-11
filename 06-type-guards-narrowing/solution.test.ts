/**
 * ============================================================================
 * TESTS: PROJECT 06 - TYPE GUARDS & NARROWING
 * ============================================================================
 */

import {
    padLeft,
    formatValue,
    NetworkError,
    ValidationError,
    handleError,
    User,
    Product,
    processEntity,
    isString,
    isNumber,
    isArray,
    isDefined,
    isUser,
    IUser,
    processUnknownData,
    Circle,
    Rectangle,
    Triangle,
    Shape,
    getArea,
    ApiResponse,
    handleResponse,
    makeSound,
    isAdmin,
    getUserInfo,
    printIfTruthy,
    getLength,
    compact,
    handleStatus,
    assertNever,
    handleEvent,
    validateEmail,
    validateAge,
    processFieldResult,
    assert,
    assertIsString,
    processAssertedValue,
    processArrayOrSingle,
} from './solution';

// ============================================================================
// PART 1: TYPEOF TYPE GUARDS
// ============================================================================

describe('typeof Type Guards', () => {
    describe('padLeft', () => {
        it('should pad with spaces when given number', () => {
            expect(padLeft('hello', 3)).toBe('   hello');
            expect(padLeft('world', 0)).toBe('world');
        });

        it('should pad with string when given string', () => {
            expect(padLeft('hello', '>>> ')).toBe('>>> hello');
            expect(padLeft('world', '')).toBe('world');
        });
    });

    describe('formatValue', () => {
        it('should format string with quotes', () => {
            expect(formatValue('hello')).toBe('"hello"');
        });

        it('should format number with 2 decimals', () => {
            expect(formatValue(42)).toBe('42.00');
            expect(formatValue(3.14159)).toBe('3.14');
        });

        it('should format boolean as YES/NO', () => {
            expect(formatValue(true)).toBe('YES');
            expect(formatValue(false)).toBe('NO');
        });

        it('should format null', () => {
            expect(formatValue(null)).toBe('NULL');
        });

        it('should format undefined', () => {
            expect(formatValue(undefined)).toBe('UNDEFINED');
        });
    });
});

// ============================================================================
// PART 2: INSTANCEOF TYPE GUARDS
// ============================================================================

describe('instanceof Type Guards', () => {
    describe('handleError', () => {
        it('should handle ValidationError', () => {
            const error = new ValidationError('Invalid', 'email', 'bad@');
            const result = handleError(error);
            expect(result).toContain('Validation failed');
            expect(result).toContain('email');
        });

        it('should handle NetworkError', () => {
            const error = new NetworkError('Not found', 404, '/api/users');
            const result = handleError(error);
            expect(result).toContain('Network error');
            expect(result).toContain('404');
            expect(result).toContain('/api/users');
        });

        it('should handle base Error', () => {
            const error = new Error('Something went wrong');
            const result = handleError(error);
            expect(result).toBe('Error: Something went wrong');
        });
    });

    describe('processEntity', () => {
        it('should process User', () => {
            const user = new User(1, 'Alice', 'alice@example.com');
            const result = processEntity(user);
            expect(result).toContain('User');
            expect(result).toContain('Alice');
            expect(result).toContain('alice@example.com');
        });

        it('should process Product', () => {
            const product = new Product(1, 'Laptop', 999);
            const result = processEntity(product);
            expect(result).toContain('Product');
            expect(result).toContain('Laptop');
            expect(result).toContain('999');
        });
    });
});

// ============================================================================
// PART 3: CUSTOM TYPE GUARDS
// ============================================================================

describe('Custom Type Guards', () => {
    describe('isString', () => {
        it('should return true for strings', () => {
            expect(isString('hello')).toBe(true);
            expect(isString('')).toBe(true);
        });

        it('should return false for non-strings', () => {
            expect(isString(42)).toBe(false);
            expect(isString(null)).toBe(false);
            expect(isString(undefined)).toBe(false);
            expect(isString({})).toBe(false);
        });
    });

    describe('isNumber', () => {
        it('should return true for valid numbers', () => {
            expect(isNumber(42)).toBe(true);
            expect(isNumber(0)).toBe(true);
            expect(isNumber(-1)).toBe(true);
            expect(isNumber(3.14)).toBe(true);
        });

        it('should return false for NaN', () => {
            expect(isNumber(NaN)).toBe(false);
        });

        it('should return false for non-numbers', () => {
            expect(isNumber('42')).toBe(false);
            expect(isNumber(null)).toBe(false);
        });
    });

    describe('isArray', () => {
        it('should return true for arrays', () => {
            expect(isArray([])).toBe(true);
            expect(isArray([1, 2, 3])).toBe(true);
        });

        it('should return false for non-arrays', () => {
            expect(isArray({})).toBe(false);
            expect(isArray('array')).toBe(false);
            expect(isArray(null)).toBe(false);
        });
    });

    describe('isDefined', () => {
        it('should return true for defined values', () => {
            expect(isDefined(0)).toBe(true);
            expect(isDefined('')).toBe(true);
            expect(isDefined(false)).toBe(true);
        });

        it('should return false for null/undefined', () => {
            expect(isDefined(null)).toBe(false);
            expect(isDefined(undefined)).toBe(false);
        });
    });

    describe('isUser', () => {
        it('should return true for valid User objects', () => {
            const user: IUser = {
                id: 1,
                name: 'Alice',
                email: 'alice@example.com'
            };
            expect(isUser(user)).toBe(true);
        });

        it('should return false for invalid objects', () => {
            expect(isUser({})).toBe(false);
            expect(isUser({ id: 1 })).toBe(false);
            expect(isUser({ id: 1, name: 'Alice' })).toBe(false);
            expect(isUser({ id: '1', name: 'Alice', email: 'alice@example.com' })).toBe(false);
        });

        it('should return false for non-objects', () => {
            expect(isUser(null)).toBe(false);
            expect(isUser('user')).toBe(false);
            expect(isUser(42)).toBe(false);
        });
    });

    describe('processUnknownData', () => {
        it('should process User data', () => {
            const user: IUser = {
                id: 1,
                name: 'Alice',
                email: 'alice@example.com'
            };
            const result = processUnknownData(user);
            expect(result).toContain('User');
            expect(result).toContain('Alice');
        });

        it('should process string data', () => {
            const result = processUnknownData('hello');
            expect(result).toContain('String');
            expect(result).toContain('hello');
        });

        it('should process number data', () => {
            const result = processUnknownData(42);
            expect(result).toContain('Number');
            expect(result).toContain('42');
        });

        it('should handle unknown types', () => {
            const result = processUnknownData(null);
            expect(result).toBe('Unknown type');
        });
    });
});

// ============================================================================
// PART 4: DISCRIMINATED UNIONS
// ============================================================================

describe('Discriminated Unions', () => {
    describe('getArea', () => {
        it('should calculate circle area', () => {
            const circle: Circle = { kind: 'circle', radius: 5 };
            const area = getArea(circle);
            expect(area).toBeCloseTo(Math.PI * 25, 2);
        });

        it('should calculate rectangle area', () => {
            const rectangle: Rectangle = { kind: 'rectangle', width: 4, height: 5 };
            const area = getArea(rectangle);
            expect(area).toBe(20);
        });

        it('should calculate triangle area', () => {
            const triangle: Triangle = { kind: 'triangle', base: 6, height: 4 };
            const area = getArea(triangle);
            expect(area).toBe(12);
        });
    });

    describe('handleResponse', () => {
        it('should handle success response', () => {
            const response: ApiResponse<{ id: number }> = {
                status: 'success',
                data: { id: 1 }
            };
            const result = handleResponse(response);
            expect(result).toContain('Success');
            expect(result).toContain('{"id":1}');
        });

        it('should handle error response', () => {
            const response: ApiResponse<any> = {
                status: 'error',
                error: 'Not found',
                code: 404
            };
            const result = handleResponse(response);
            expect(result).toContain('Error 404');
            expect(result).toContain('Not found');
        });

        it('should handle loading response', () => {
            const response: ApiResponse<any> = {
                status: 'loading'
            };
            const result = handleResponse(response);
            expect(result).toBe('Loading...');
        });
    });
});

// ============================================================================
// PART 5: IN OPERATOR NARROWING
// ============================================================================

describe('in Operator Narrowing', () => {
    describe('makeSound', () => {
        it('should make cat meow', () => {
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

            const cat = {
                name: 'Whiskers',
                meow: () => console.log('Meow!')
            };

            makeSound(cat);
            // Just verify it doesn't throw
            expect(true).toBe(true);

            consoleSpy.mockRestore();
        });

        it('should make dog bark', () => {
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

            const dog = {
                name: 'Rex',
                bark: () => console.log('Woof!')
            };

            makeSound(dog);
            // Just verify it doesn't throw
            expect(true).toBe(true);

            consoleSpy.mockRestore();
        });
    });

    describe('isAdmin and getUserInfo', () => {
        it('should identify basic user', () => {
            const user = { id: 1, name: 'Alice' };
            expect(isAdmin(user)).toBe(false);
            expect(getUserInfo(user)).toBe('User Alice');
        });

        it('should identify admin user', () => {
            const admin = {
                id: 2,
                name: 'Bob',
                adminLevel: 5,
                permissions: ['read', 'write', 'delete']
            };
            expect(isAdmin(admin)).toBe(true);
            expect(getUserInfo(admin)).toContain('Admin Bob');
            expect(getUserInfo(admin)).toContain('Level 5');
        });
    });
});

// ============================================================================
// PART 6: TRUTHINESS NARROWING
// ============================================================================

describe('Truthiness Narrowing', () => {
    describe('printIfTruthy', () => {
        it('should print truthy string', () => {
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
            printIfTruthy('hello');
            expect(consoleSpy).toHaveBeenCalledWith('HELLO');
            consoleSpy.mockRestore();
        });

        it('should not print null', () => {
            const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
            printIfTruthy(null);
            expect(consoleSpy).not.toHaveBeenCalled();
            consoleSpy.mockRestore();
        });
    });

    describe('getLength', () => {
        it('should return string length', () => {
            expect(getLength('hello')).toBe(5);
        });

        it('should return 0 for null', () => {
            expect(getLength(null)).toBe(0);
        });

        it('should return 0 for undefined', () => {
            expect(getLength(undefined)).toBe(0);
        });

        it('should return 0 for empty string', () => {
            expect(getLength('')).toBe(0);
        });
    });

    describe('compact', () => {
        it('should remove null and undefined', () => {
            const array = [1, null, 2, undefined, 3];
            const result = compact(array);
            expect(result).toEqual([1, 2, 3]);
        });

        it('should keep falsy values (0, false, "")', () => {
            const array = [0, false, '', null, undefined];
            const result = compact(array);
            expect(result).toEqual([0, false, '']);
        });

        it('should handle empty array', () => {
            expect(compact([])).toEqual([]);
        });
    });
});

// ============================================================================
// PART 7: NEVER TYPE & EXHAUSTIVENESS
// ============================================================================

describe('never Type and Exhaustiveness', () => {
    describe('handleStatus', () => {
        it('should handle idle status', () => {
            expect(handleStatus('idle')).toBe('Waiting...');
        });

        it('should handle loading status', () => {
            expect(handleStatus('loading')).toBe('Loading...');
        });

        it('should handle success status', () => {
            expect(handleStatus('success')).toBe('Done!');
        });

        it('should handle error status', () => {
            expect(handleStatus('error')).toBe('Failed!');
        });
    });

    describe('assertNever', () => {
        it('should throw error', () => {
            expect(() => assertNever({} as never)).toThrow('Unexpected value');
        });
    });
});

// ============================================================================
// PART 8: REAL-WORLD EXAMPLES
// ============================================================================

describe('Real-World Examples', () => {
    describe('Event System', () => {
        beforeEach(() => {
            jest.spyOn(console, 'log').mockImplementation();
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it('should handle login event', () => {
            const event = {
                type: 'login' as const,
                userId: 1,
                timestamp: new Date()
            };
            handleEvent(event);
            expect(console.log).toHaveBeenCalled();
        });

        it('should handle logout event', () => {
            const event = {
                type: 'logout' as const,
                userId: 1,
                timestamp: new Date()
            };
            handleEvent(event);
            expect(console.log).toHaveBeenCalled();
        });

        it('should handle pageView event', () => {
            const event = {
                type: 'pageView' as const,
                url: '/home',
                timestamp: new Date()
            };
            handleEvent(event);
            expect(console.log).toHaveBeenCalled();
        });

        it('should handle click event', () => {
            const event = {
                type: 'click' as const,
                elementId: 'button-1',
                x: 100,
                y: 200,
                timestamp: new Date()
            };
            handleEvent(event);
            expect(console.log).toHaveBeenCalled();
        });
    });

    describe('Form Validation', () => {
        describe('validateEmail', () => {
            it('should validate correct email', () => {
                const result = validateEmail('user@example.com');
                expect(result.valid).toBe(true);
                if (result.valid) {
                    expect(result.value).toBe('user@example.com');
                }
            });

            it('should reject empty email', () => {
                const result = validateEmail('');
                expect(result.valid).toBe(false);
                if (!result.valid) {
                    expect(result.errors).toContain('Email is required');
                }
            });

            it('should reject email without @', () => {
                const result = validateEmail('invalid-email');
                expect(result.valid).toBe(false);
                if (!result.valid) {
                    expect(result.errors).toContain('Email must contain @');
                }
            });

            it('should reject short email', () => {
                const result = validateEmail('a@b');
                expect(result.valid).toBe(false);
                if (!result.valid) {
                    expect(result.errors).toContain('Email is too short');
                }
            });
        });

        describe('validateAge', () => {
            it('should validate correct age', () => {
                const result = validateAge(25);
                expect(result.valid).toBe(true);
                if (result.valid) {
                    expect(result.value).toBe(25);
                }
            });

            it('should reject negative age', () => {
                const result = validateAge(-5);
                expect(result.valid).toBe(false);
                if (!result.valid) {
                    expect(result.errors).toContain('Age cannot be negative');
                }
            });

            it('should reject unrealistic age', () => {
                const result = validateAge(200);
                expect(result.valid).toBe(false);
                if (!result.valid) {
                    expect(result.errors).toContain('Age is unrealistic');
                }
            });
        });

        describe('processFieldResult', () => {
            it('should process valid result', () => {
                const result = { valid: true as const, value: 'test' };
                const output = processFieldResult(result);
                expect(output).toContain('Valid');
                expect(output).toContain('test');
            });

            it('should process invalid result', () => {
                const result = { valid: false as const, errors: ['Error 1', 'Error 2'] };
                const output = processFieldResult(result);
                expect(output).toContain('Invalid');
                expect(output).toContain('Error 1');
                expect(output).toContain('Error 2');
            });
        });
    });
});

// ============================================================================
// PART 9: ADVANCED PATTERNS
// ============================================================================

describe('Advanced Patterns', () => {
    describe('Assertion Functions', () => {
        describe('assert', () => {
            it('should not throw for truthy condition', () => {
                expect(() => assert(true, 'Should not throw')).not.toThrow();
            });

            it('should throw for falsy condition', () => {
                expect(() => assert(false, 'Should throw')).toThrow('Should throw');
            });
        });

        describe('assertIsString', () => {
            it('should not throw for string', () => {
                expect(() => assertIsString('hello')).not.toThrow();
            });

            it('should throw for non-string', () => {
                expect(() => assertIsString(42)).toThrow('Value must be string');
            });
        });

        describe('processAssertedValue', () => {
            it('should process string value', () => {
                const result = processAssertedValue('hello');
                expect(result).toBe('HELLO');
            });

            it('should throw for non-string', () => {
                expect(() => processAssertedValue(42)).toThrow();
            });
        });
    });

    describe('processArrayOrSingle', () => {
        it('should return array as-is', () => {
            const input = [1, 2, 3];
            const result = processArrayOrSingle(input);
            expect(result).toBe(input);
            expect(result).toEqual([1, 2, 3]);
        });

        it('should wrap single value in array', () => {
            const result = processArrayOrSingle(42);
            expect(result).toEqual([42]);
        });

        it('should handle string', () => {
            const result = processArrayOrSingle('hello');
            expect(result).toEqual(['hello']);
        });

        it('should handle array of strings', () => {
            const input = ['a', 'b', 'c'];
            const result = processArrayOrSingle(input);
            expect(result).toBe(input);
        });
    });
});

// ============================================================================
// INTEGRATION TESTS
// ============================================================================

describe('Integration: Type Guards & Narrowing', () => {
    it('should combine multiple type guard patterns', () => {
        interface Data {
            id?: number;
            name?: string;
            items?: string[];
        }

        function processData(data: unknown): string {
            if (!data || typeof data !== 'object') {
                return 'Invalid data';
            }

            const obj = data as Data;

            if (isDefined(obj.id) && isDefined(obj.name)) {
                return `${obj.name} (${obj.id})`;
            }

            if (isDefined(obj.items) && isArray(obj.items)) {
                return `Items: ${obj.items.join(', ')}`;
            }

            return 'Incomplete data';
        }

        expect(processData({ id: 1, name: 'Test' })).toBe('Test (1)');
        expect(processData({ items: ['a', 'b'] })).toBe('Items: a, b');
        expect(processData({})).toBe('Incomplete data');
        expect(processData(null)).toBe('Invalid data');
    });

    it('should handle nested discriminated unions', () => {
        type Success = { type: 'success'; value: number };
        type Failure = { type: 'failure'; error: string };
        type Result = Success | Failure;

        type ApiData = {
            status: 'ok';
            result: Result;
        } | {
            status: 'error';
            message: string;
        };

        function handleApiData(data: ApiData): string {
            if (data.status === 'error') {
                return `API Error: ${data.message}`;
            }

            if (data.result.type === 'success') {
                return `Success: ${data.result.value}`;
            }

            return `Failure: ${data.result.error}`;
        }

        expect(handleApiData({ status: 'ok', result: { type: 'success', value: 42 } }))
            .toBe('Success: 42');
        expect(handleApiData({ status: 'ok', result: { type: 'failure', error: 'Oops' } }))
            .toBe('Failure: Oops');
        expect(handleApiData({ status: 'error', message: 'Server down' }))
            .toBe('API Error: Server down');
    });
});
