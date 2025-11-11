/**
 * ============================================================================
 * PROJECT 05: ASYNC PATTERNS
 * ============================================================================
 *
 * 🎯 LEARNING OBJECTIVES:
 *    - Type Promises and async functions correctly
 *    - Handle async errors with proper typing
 *    - Use Promise combinators type-safely (all, race, allSettled)
 *    - Work with AsyncIterators and generators
 *    - Apply Result<T, E> pattern for error handling
 *    - Build async task queues and retry logic
 *
 * 🔥 WHY THIS MATTERS:
 *    Modern JavaScript is async-first. TypeScript's async typing prevents:
 *    - Unhandled promise rejections
 *    - Type errors in async chains
 *    - Race conditions from improper typing
 *    - Silent failures in error handling
 *
 *    Real-world: Async operations are everywhere - API calls, database queries,
 *    file operations, timers. Proper typing catches bugs before runtime.
 *
 * ⚡ PERFORMANCE:
 *    - Type checking: Compile-time only (zero runtime cost)
 *    - Async operations: Same performance as vanilla JS
 *    - Error handling: Minimal overhead with Result pattern
 *
 * ============================================================================
 */

// ============================================================================
// PART 1: BASIC PROMISE TYPING
// ============================================================================

/**
 * Fetches user data from an API (simulated).
 *
 * Demonstrates basic Promise typing.
 *
 * @param id - User ID to fetch
 * @returns Promise resolving to User object
 */
export interface User {
    id: number;
    name: string;
    email: string;
}

export async function fetchUser(id: number): Promise<User> {
    //                                         ^
    //                                         └─ Promise<User> return type
    // Simulate API call
    await delay(100);

    return {
        id,
        name: `User ${id}`,
        email: `user${id}@example.com`
    };
}

/**
 * Utility function to delay execution.
 */
export function delay(ms: number): Promise<void> {
    //                                      ^
    //                                      └─ Promise<void> for delays
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================================================
// PART 2: RESULT TYPE FOR ERROR HANDLING
// ============================================================================

/**
 * Result type representing success or failure.
 *
 * This is a better alternative to throwing exceptions for expected errors.
 * Inspired by Rust's Result<T, E>.
 *
 * @template T - Success value type
 * @template E - Error type (defaults to Error)
 */
export type Result<T, E = Error> =
    | { success: true; value: T }
    | { success: false; error: E };

/**
 * Creates a success result.
 */
export function success<T>(value: T): Result<T, never> {
    return { success: true, value };
}

/**
 * Creates a failure result.
 */
export function failure<E>(error: E): Result<never, E> {
    return { success: false, error };
}

/**
 * Fetches user with Result type (no exceptions thrown).
 *
 * @param id - User ID
 * @returns Result<User, Error>
 */
export async function fetchUserSafe(id: number): Promise<Result<User>> {
    try {
        if (id <= 0) {
            return failure(new Error('Invalid user ID'));
        }

        await delay(50);

        return success({
            id,
            name: `User ${id}`,
            email: `user${id}@example.com`
        });
    } catch (error) {
        return failure(error as Error);
    }
}

// ============================================================================
// PART 3: PROMISE COMBINATORS
// ============================================================================

/**
 * Fetches multiple users in parallel.
 *
 * Demonstrates Promise.all with proper typing.
 *
 * @param ids - Array of user IDs
 * @returns Promise<User[]>
 */
export async function fetchMultipleUsers(ids: number[]): Promise<User[]> {
    // Promise.all preserves array types
    const promises = ids.map(id => fetchUser(id));
    //    ^
    //    └─ Type: Promise<User>[]

    return Promise.all(promises);
    //     ^
    //     └─ Type: Promise<User[]>
}

/**
 * Fetches first user that responds.
 *
 * Demonstrates Promise.race.
 */
export async function fetchFirstUser(ids: number[]): Promise<User> {
    const promises = ids.map(id => fetchUser(id));
    return Promise.race(promises);
}

/**
 * Fetches multiple users with Result pattern.
 *
 * Uses Promise.allSettled to handle partial failures.
 */
export async function fetchMultipleUsersSafe(
    ids: number[]
): Promise<Result<User>[]> {
    const promises = ids.map(id => fetchUserSafe(id));
    return Promise.all(promises);
}

// ============================================================================
// PART 4: ASYNC ITERATORS
// ============================================================================

/**
 * Async generator that yields numbers with delay.
 *
 * Demonstrates async generators and AsyncIterator typing.
 */
export async function* numberGenerator(
    count: number,
    delayMs: number = 100
): AsyncIterableIterator<number> {
    //  ^
    //  └─ AsyncIterableIterator<number>
    for (let i = 0; i < count; i++) {
        await delay(delayMs);
        yield i;
    }
}

/**
 * Processes items from async iterator.
 */
export async function processAsyncItems<T>(
    iterator: AsyncIterable<T>,
    processor: (item: T) => void | Promise<void>
): Promise<void> {
    for await (const item of iterator) {
        //        ^
        //        └─ for await...of for async iteration
        await processor(item);
    }
}

// ============================================================================
// PART 5: RETRY LOGIC
// ============================================================================

/**
 * Retries an async operation with exponential backoff.
 *
 * @template T - Return type of the operation
 * @param operation - Async function to retry
 * @param maxRetries - Maximum number of retry attempts
 * @param baseDelay - Base delay in ms (doubles each retry)
 * @returns Promise<T>
 */
export async function retry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
): Promise<T> {
    let lastError: Error;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await operation();
        } catch (error) {
            lastError = error as Error;

            if (attempt < maxRetries) {
                const delayMs = baseDelay * Math.pow(2, attempt);
                console.log(`Retry attempt ${attempt + 1}/${maxRetries}, waiting ${delayMs}ms`);
                await delay(delayMs);
            }
        }
    }

    throw new Error(`Operation failed after ${maxRetries} retries: ${lastError!.message}`);
}

// ============================================================================
// PART 6: ASYNC TASK QUEUE
// ============================================================================

/**
 * Task queue that processes async tasks with concurrency limit.
 *
 * Demonstrates advanced async patterns.
 */
export class AsyncTaskQueue<T> {
    private queue: (() => Promise<T>)[] = [];
    private running: number = 0;
    private results: T[] = [];

    constructor(private concurrency: number = 2) {}

    /**
     * Adds a task to the queue.
     */
    add(task: () => Promise<T>): void {
        this.queue.push(task);
    }

    /**
     * Processes all tasks with concurrency limit.
     */
    async run(): Promise<T[]> {
        this.results = [];
        const promises: Promise<void>[] = [];

        for (let i = 0; i < this.concurrency; i++) {
            promises.push(this.worker());
        }

        await Promise.all(promises);
        return this.results;
    }

    /**
     * Worker that processes tasks from queue.
     */
    private async worker(): Promise<void> {
        while (this.queue.length > 0) {
            const task = this.queue.shift();
            if (!task) break;

            this.running++;
            try {
                const result = await task();
                this.results.push(result);
            } catch (error) {
                console.error('Task failed:', error);
            } finally {
                this.running--;
            }
        }
    }

    /**
     * Gets number of running tasks.
     */
    getRunningCount(): number {
        return this.running;
    }
}

// ============================================================================
// PART 7: TIMEOUT WRAPPER
// ============================================================================

/**
 * Wraps a promise with a timeout.
 *
 * @template T - Promise result type
 * @param promise - Promise to wrap
 * @param timeoutMs - Timeout in milliseconds
 * @returns Promise<T>
 * @throws Error if timeout occurs
 */
export async function withTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number
): Promise<T> {
    const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => {
            reject(new Error(`Operation timed out after ${timeoutMs}ms`));
        }, timeoutMs);
    });

    return Promise.race([promise, timeoutPromise]);
}

// ============================================================================
// PART 8: ASYNC CACHE
// ============================================================================

/**
 * Cache for async operations with TTL (Time To Live).
 *
 * Prevents duplicate in-flight requests and caches results.
 */
export class AsyncCache<K, V> {
    private cache: Map<K, { value: V; expiry: number }> = new Map();
    private inFlight: Map<K, Promise<V>> = new Map();

    constructor(private ttlMs: number = 60000) {}

    /**
     * Gets value from cache or computes it.
     *
     * @param key - Cache key
     * @param compute - Function to compute value if not cached
     * @returns Promise<V>
     */
    async get(key: K, compute: () => Promise<V>): Promise<V> {
        // Check cache
        const cached = this.cache.get(key);
        if (cached && cached.expiry > Date.now()) {
            return cached.value;
        }

        // Check if already in flight
        const inFlight = this.inFlight.get(key);
        if (inFlight) {
            return inFlight;
        }

        // Compute and cache
        const promise = compute();
        this.inFlight.set(key, promise);

        try {
            const value = await promise;
            this.cache.set(key, {
                value,
                expiry: Date.now() + this.ttlMs
            });
            return value;
        } finally {
            this.inFlight.delete(key);
        }
    }

    /**
     * Clears the cache.
     */
    clear(): void {
        this.cache.clear();
        this.inFlight.clear();
    }

    /**
     * Gets cache size.
     */
    size(): number {
        return this.cache.size;
    }
}

// ============================================================================
// PART 9: DEBOUNCE & THROTTLE
// ============================================================================

/**
 * Debounces an async function.
 *
 * Only calls the function after it stops being called for delayMs.
 */
export function debounce<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    delayMs: number
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
    let timeoutId: NodeJS.Timeout | null = null;

    return function (...args: Parameters<T>): Promise<ReturnType<T>> {
        return new Promise((resolve, reject) => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }

            timeoutId = setTimeout(async () => {
                try {
                    const result = await fn(...args);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            }, delayMs);
        });
    };
}

/**
 * Throttles an async function.
 *
 * Ensures function is called at most once per delayMs.
 */
export function throttle<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    delayMs: number
): (...args: Parameters<T>) => Promise<ReturnType<T> | undefined> {
    let lastCall = 0;

    return async function (...args: Parameters<T>): Promise<ReturnType<T> | undefined> {
        const now = Date.now();

        if (now - lastCall >= delayMs) {
            lastCall = now;
            return await fn(...args);
        }

        return undefined;
    };
}

// ============================================================================
// REAL-WORLD EXAMPLE: API CLIENT WITH RETRY AND CACHE
// ============================================================================

/**
 * API client with retry logic, caching, and timeout.
 */
export class ApiClient {
    private cache: AsyncCache<string, any>;

    constructor(
        private baseUrl: string,
        private timeout: number = 5000,
        private maxRetries: number = 3
    ) {
        this.cache = new AsyncCache(60000); // 1 minute TTL
    }

    /**
     * Performs GET request with retry, cache, and timeout.
     */
    async get<T>(endpoint: string, useCache: boolean = true): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;

        const fetcher = async (): Promise<T> => {
            const operation = async () => {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                return response.json();
            };

            const withRetry = () => retry(operation, this.maxRetries, 1000);
            return withTimeout(withRetry(), this.timeout);
        };

        if (useCache) {
            return this.cache.get(url, fetcher);
        }

        return fetcher();
    }

    /**
     * Clears the cache.
     */
    clearCache(): void {
        this.cache.clear();
    }
}
