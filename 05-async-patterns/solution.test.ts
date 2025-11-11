/**
 * TESTS: PROJECT 05 - ASYNC PATTERNS
 */

import {
    fetchUser,
    delay,
    success,
    failure,
    fetchUserSafe,
    fetchMultipleUsers,
    fetchFirstUser,
    numberGenerator,
    processAsyncItems,
    retry,
    AsyncTaskQueue,
    withTimeout,
    AsyncCache,
    debounce,
    throttle,
    ApiClient,
} from './solution';

describe('Async Patterns', () => {
    describe('Basic Promise Typing', () => {
        it('should fetch user correctly', async () => {
            const user = await fetchUser(1);
            expect(user.id).toBe(1);
            expect(user.name).toBe('User 1');
            expect(user.email).toBe('user1@example.com');
        });

        it('should delay execution', async () => {
            const start = Date.now();
            await delay(100);
            const elapsed = Date.now() - start;
            expect(elapsed).toBeGreaterThanOrEqual(90);
        });
    });

    describe('Result Type', () => {
        it('should create success result', () => {
            const result = success(42);
            expect(result.success).toBe(true);
            if (result.success) {
                expect(result.value).toBe(42);
            }
        });

        it('should create failure result', () => {
            const error = new Error('Test error');
            const result = failure(error);
            expect(result.success).toBe(false);
            if (!result.success) {
                expect(result.error).toBe(error);
            }
        });

        it('should fetch user safely - success case', async () => {
            const result = await fetchUserSafe(1);
            expect(result.success).toBe(true);
            if (result.success) {
                expect(result.value.id).toBe(1);
            }
        });

        it('should fetch user safely - error case', async () => {
            const result = await fetchUserSafe(-1);
            expect(result.success).toBe(false);
            if (!result.success) {
                expect(result.error.message).toContain('Invalid');
            }
        });
    });

    describe('Promise Combinators', () => {
        it('should fetch multiple users in parallel', async () => {
            const users = await fetchMultipleUsers([1, 2, 3]);
            expect(users).toHaveLength(3);
            expect(users[0].id).toBe(1);
            expect(users[1].id).toBe(2);
            expect(users[2].id).toBe(3);
        });

        it('should fetch first user that responds', async () => {
            const user = await fetchFirstUser([1, 2, 3]);
            expect(user.id).toBeGreaterThanOrEqual(1);
            expect(user.id).toBeLessThanOrEqual(3);
        });
    });

    describe('Async Iterators', () => {
        it('should generate numbers asynchronously', async () => {
            const numbers: number[] = [];

            for await (const num of numberGenerator(3, 10)) {
                numbers.push(num);
            }

            expect(numbers).toEqual([0, 1, 2]);
        });

        it('should process async items', async () => {
            const results: number[] = [];

            await processAsyncItems(
                numberGenerator(3, 10),
                async (item) => {
                    results.push(item * 2);
                }
            );

            expect(results).toEqual([0, 2, 4]);
        });
    });

    describe('Retry Logic', () => {
        it('should succeed on first try', async () => {
            let attempts = 0;
            const operation = async () => {
                attempts++;
                return 'success';
            };

            const result = await retry(operation, 3, 10);
            expect(result).toBe('success');
            expect(attempts).toBe(1);
        });

        it('should retry on failure and eventually succeed', async () => {
            let attempts = 0;
            const operation = async () => {
                attempts++;
                if (attempts < 3) {
                    throw new Error('Not yet');
                }
                return 'success';
            };

            const result = await retry(operation, 3, 10);
            expect(result).toBe('success');
            expect(attempts).toBe(3);
        });

        it('should fail after max retries', async () => {
            const operation = async () => {
                throw new Error('Always fails');
            };

            await expect(retry(operation, 2, 10)).rejects.toThrow();
        });
    });

    describe('AsyncTaskQueue', () => {
        it('should process tasks with concurrency limit', async () => {
            const queue = new AsyncTaskQueue<number>(2);
            const results: number[] = [];

            queue.add(async () => {
                await delay(50);
                return 1;
            });
            queue.add(async () => {
                await delay(50);
                return 2;
            });
            queue.add(async () => {
                await delay(50);
                return 3;
            });

            const taskResults = await queue.run();
            expect(taskResults).toHaveLength(3);
            expect(taskResults).toContain(1);
            expect(taskResults).toContain(2);
            expect(taskResults).toContain(3);
        });

        it('should respect concurrency limit', async () => {
            const queue = new AsyncTaskQueue<number>(1);
            let concurrent = 0;
            let maxConcurrent = 0;

            for (let i = 0; i < 3; i++) {
                queue.add(async () => {
                    concurrent++;
                    maxConcurrent = Math.max(maxConcurrent, concurrent);
                    await delay(50);
                    concurrent--;
                    return i;
                });
            }

            await queue.run();
            expect(maxConcurrent).toBe(1);
        });
    });

    describe('Timeout Wrapper', () => {
        it('should resolve before timeout', async () => {
            const promise = delay(50).then(() => 'success');
            const result = await withTimeout(promise, 200);
            expect(result).toBe('success');
        });

        it('should reject on timeout', async () => {
            const promise = delay(200).then(() => 'success');
            await expect(withTimeout(promise, 50)).rejects.toThrow('timed out');
        });
    });

    describe('AsyncCache', () => {
        it('should cache async results', async () => {
            const cache = new AsyncCache<string, number>(1000);
            let computeCount = 0;

            const compute = async () => {
                computeCount++;
                await delay(10);
                return 42;
            };

            const result1 = await cache.get('key', compute);
            const result2 = await cache.get('key', compute);

            expect(result1).toBe(42);
            expect(result2).toBe(42);
            expect(computeCount).toBe(1); // Only computed once
        });

        it('should handle concurrent requests', async () => {
            const cache = new AsyncCache<string, number>(1000);
            let computeCount = 0;

            const compute = async () => {
                computeCount++;
                await delay(50);
                return 42;
            };

            // Start two concurrent requests
            const [result1, result2] = await Promise.all([
                cache.get('key', compute),
                cache.get('key', compute)
            ]);

            expect(result1).toBe(42);
            expect(result2).toBe(42);
            expect(computeCount).toBe(1); // Should only compute once
        });

        it('should clear cache', async () => {
            const cache = new AsyncCache<string, number>(1000);
            let computeCount = 0;

            const compute = async () => {
                computeCount++;
                return 42;
            };

            await cache.get('key', compute);
            cache.clear();
            await cache.get('key', compute);

            expect(computeCount).toBe(2); // Computed twice after clear
        });
    });

    describe('Debounce', () => {
        it('should debounce async function', async () => {
            let callCount = 0;
            const fn = async (value: number) => {
                callCount++;
                return value * 2;
            };

            const debounced = debounce(fn, 100);

            // Call multiple times rapidly
            debounced(1);
            debounced(2);
            const result = await debounced(3);

            // Only last call should execute
            expect(result).toBe(6);
            expect(callCount).toBe(1);
        });
    });

    describe('Throttle', () => {
        it('should throttle async function', async () => {
            let callCount = 0;
            const fn = async (value: number) => {
                callCount++;
                return value * 2;
            };

            const throttled = throttle(fn, 100);

            const result1 = await throttled(1);
            const result2 = await throttled(2); // Should be throttled
            await delay(150);
            const result3 = await throttled(3);

            expect(result1).toBe(2);
            expect(result2).toBeUndefined(); // Throttled
            expect(result3).toBe(6);
            expect(callCount).toBe(2);
        });
    });

    describe('ApiClient', () => {
        it('should create API client', () => {
            const client = new ApiClient('https://api.example.com');
            expect(client).toBeDefined();
        });

        it('should clear cache', () => {
            const client = new ApiClient('https://api.example.com');
            client.clearCache();
            expect(true).toBe(true); // Just verify no error
        });
    });

    describe('Integration Tests', () => {
        it('should combine multiple async patterns', async () => {
            // Create queue
            const queue = new AsyncTaskQueue<number>(2);

            // Add tasks that fetch and process
            for (let i = 1; i <= 3; i++) {
                queue.add(async () => {
                    const result = await fetchUserSafe(i);
                    if (result.success) {
                        return result.value.id;
                    }
                    return 0;
                });
            }

            const results = await queue.run();
            expect(results).toHaveLength(3);
            expect(results).toContain(1);
            expect(results).toContain(2);
            expect(results).toContain(3);
        });
    });
});
