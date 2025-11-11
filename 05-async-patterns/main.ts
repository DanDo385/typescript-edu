/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 05 - ASYNC PATTERNS
 * ============================================================================
 *
 * Run: ts-node main.ts (or npx ts-node main.ts)
 * ============================================================================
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

function printSection(title: string) {
    console.log('\n' + '='.repeat(80));
    console.log(`  ${title}`);
    console.log('='.repeat(80) + '\n');
}

async function main() {
    console.log('\n⚡ Async Patterns - Interactive Demo\n');

    printSection('1. BASIC PROMISE TYPING - Type Safety');

    console.log('Fetching user with ID 1...');
    const user = await fetchUser(1);
    console.log(`✓ User fetched: ${JSON.stringify(user)}`);
    console.log('  Type: Promise<User> automatically inferred!');

    console.log('\nDelaying for 100ms...');
    const start = Date.now();
    await delay(100);
    console.log(`✓ Delayed for ${Date.now() - start}ms`);

    printSection('2. RESULT TYPE - Error Handling Without Exceptions');

    console.log('Result Type Pattern: Never throw, always return Result<T, E>');
    console.log('');

    const successResult = success(42);
    console.log('Success case:', successResult);
    if (successResult.success) {
        console.log(`  ✓ Value: ${successResult.value}`);
    }

    const errorResult = failure(new Error('Something went wrong'));
    console.log('\nFailure case:', { success: errorResult.success });
    if (!errorResult.success) {
        console.log(`  ✗ Error: ${errorResult.error.message}`);
    }

    console.log('\nFetching user safely (ID 1)...');
    const safeResult1 = await fetchUserSafe(1);
    if (safeResult1.success) {
        console.log(`✓ Success: ${JSON.stringify(safeResult1.value)}`);
    }

    console.log('\nFetching invalid user (ID -1)...');
    const safeResult2 = await fetchUserSafe(-1);
    if (!safeResult2.success) {
        console.log(`✗ Failure: ${safeResult2.error.message}`);
    }

    console.log('\n💡 No try/catch needed! Errors are values.');

    printSection('3. PROMISE COMBINATORS - Parallel Operations');

    console.log('Fetching multiple users in parallel...');
    const multiStart = Date.now();
    const users = await fetchMultipleUsers([1, 2, 3]);
    const multiTime = Date.now() - multiStart;
    console.log(`✓ Fetched ${users.length} users in ${multiTime}ms`);
    users.forEach(u => console.log(`  - ${u.name}`));
    console.log('\n💡 Promise.all runs concurrently (not sequentially)!');

    console.log('\nRacing multiple fetches (first to complete wins)...');
    const raceStart = Date.now();
    const firstUser = await fetchFirstUser([1, 2, 3]);
    const raceTime = Date.now() - raceStart;
    console.log(`✓ First user returned: ${firstUser.name} (${raceTime}ms)`);
    console.log('💡 Promise.race returns as soon as ANY promise resolves.');

    printSection('4. ASYNC ITERATORS - Streaming Data');

    console.log('Generating numbers asynchronously (for await...of):');
    console.log('');
    const numbers: number[] = [];
    for await (const num of numberGenerator(5, 50)) {
        numbers.push(num);
        process.stdout.write(`${num} `);
    }
    console.log('\n');
    console.log('✓ Generated:', numbers);
    console.log('💡 Async iterators enable lazy, streaming processing!');

    console.log('\nProcessing async items with callback:');
    const processed: number[] = [];
    await processAsyncItems(
        numberGenerator(3, 30),
        async (item) => {
            processed.push(item * 10);
            console.log(`  Processed: ${item} -> ${item * 10}`);
        }
    );
    console.log(`✓ Results: ${processed}`);

    printSection('5. RETRY LOGIC - Resilience Patterns');

    let attempts = 0;
    const unreliableOperation = async () => {
        attempts++;
        console.log(`  Attempt ${attempts}...`);
        if (attempts < 3) {
            throw new Error('Temporary failure');
        }
        return 'Success!';
    };

    console.log('Retrying unreliable operation (will succeed on 3rd try):\n');
    try {
        const result = await retry(unreliableOperation, 3, 50);
        console.log(`\n✓ Final result: ${result}`);
        console.log(`✓ Total attempts: ${attempts}`);
    } catch (error) {
        console.log(`✗ Failed after all retries: ${(error as Error).message}`);
    }

    console.log('\n💡 Retry with exponential backoff handles transient failures!');

    printSection('6. ASYNC TASK QUEUE - Concurrency Control');

    const queue = new AsyncTaskQueue<number>(2); // Max 2 concurrent
    console.log('Creating task queue with concurrency limit of 2...\n');

    let concurrent = 0;
    let maxConcurrent = 0;

    for (let i = 1; i <= 5; i++) {
        queue.add(async () => {
            concurrent++;
            maxConcurrent = Math.max(maxConcurrent, concurrent);
            console.log(`  Task ${i} started (concurrent: ${concurrent})`);
            await delay(100);
            concurrent--;
            console.log(`  Task ${i} completed`);
            return i;
        });
    }

    console.log('Running all tasks...\n');
    const queueStart = Date.now();
    const results = await queue.run();
    const queueTime = Date.now() - queueStart;

    console.log(`\n✓ All tasks completed in ${queueTime}ms`);
    console.log(`✓ Results: ${results}`);
    console.log(`✓ Max concurrent: ${maxConcurrent} (limit: 2)`);
    console.log('\n💡 Task queue prevents overwhelming resources!');

    printSection('7. TIMEOUT WRAPPER - Preventing Hangs');

    console.log('Fast operation (will complete before timeout):');
    try {
        const fast = await withTimeout(delay(50).then(() => 'Done!'), 200);
        console.log(`✓ ${fast}`);
    } catch (error) {
        console.log(`✗ ${(error as Error).message}`);
    }

    console.log('\nSlow operation (will timeout):');
    try {
        await withTimeout(delay(200).then(() => 'Too slow'), 50);
        console.log('✓ Completed');
    } catch (error) {
        console.log(`✗ ${(error as Error).message}`);
    }

    console.log('\n💡 Timeouts prevent indefinite hangs!');

    printSection('8. ASYNC CACHE - Deduplication & Performance');

    const cache = new AsyncCache<string, number>(1000); // 1s TTL
    let computeCount = 0;

    const expensiveCompute = async () => {
        computeCount++;
        console.log(`  Computing... (call #${computeCount})`);
        await delay(100);
        return 42;
    };

    console.log('First call (cache miss):');
    const val1 = await cache.get('answer', expensiveCompute);
    console.log(`✓ Result: ${val1}\n`);

    console.log('Second call (cache hit):');
    const val2 = await cache.get('answer', expensiveCompute);
    console.log(`✓ Result: ${val2}\n`);

    console.log('Concurrent calls (should only compute once):');
    const [val3, val4] = await Promise.all([
        cache.get('concurrent', expensiveCompute),
        cache.get('concurrent', expensiveCompute),
    ]);
    console.log(`✓ Results: ${val3}, ${val4}\n`);

    console.log(`Total compute calls: ${computeCount}`);
    console.log('💡 Cache prevents duplicate work and deduplicates in-flight requests!');

    printSection('9. DEBOUNCE - Rate Limiting (Trailing Edge)');

    let searchCount = 0;
    const search = async (query: string) => {
        searchCount++;
        await delay(50);
        return `Results for "${query}"`;
    };

    const debouncedSearch = debounce(search, 100);

    console.log('Rapid-fire calls (only last will execute):\n');
    console.log('Calling: "a"');
    debouncedSearch('a');
    console.log('Calling: "ab"');
    debouncedSearch('ab');
    console.log('Calling: "abc"');
    const finalResult = await debouncedSearch('abc');

    console.log(`\n✓ Final result: ${finalResult}`);
    console.log(`✓ Actual searches: ${searchCount} (only last call executed)`);
    console.log('💡 Debounce waits for activity to stop!');

    printSection('10. THROTTLE - Rate Limiting (Leading Edge)');

    let saveCount = 0;
    const save = async (data: string) => {
        saveCount++;
        await delay(30);
        return `Saved: ${data}`;
    };

    const throttledSave = throttle(save, 100);

    console.log('Rapid-fire calls (first executes, others ignored):\n');

    console.log('Call 1 (t=0ms):');
    const res1 = await throttledSave('data1');
    console.log(`  ${res1}`);

    console.log('Call 2 (t=20ms, throttled):');
    const res2 = await throttledSave('data2');
    console.log(`  ${res2 || '(throttled)'}`);

    await delay(150); // Wait for throttle window to expire

    console.log('Call 3 (t=200ms, allowed):');
    const res3 = await throttledSave('data3');
    console.log(`  ${res3}`);

    console.log(`\n✓ Actual saves: ${saveCount}`);
    console.log('💡 Throttle executes immediately, then blocks for duration!');

    printSection('11. API CLIENT - Real-World Integration');

    console.log('Creating API client with retry, cache, and timeout...\n');
    const api = new ApiClient('https://api.example.com');

    console.log('Making API requests:');
    console.log('  GET /users (simulated)');
    console.log('  ✓ Automatic retry on failure');
    console.log('  ✓ Response caching');
    console.log('  ✓ Timeout protection');
    console.log('  ✓ Type-safe responses\n');

    api.clearCache();
    console.log('✓ Cache cleared');

    console.log('\n💡 Production-ready API client combines all patterns!');

    printSection('CONCLUSION');

    console.log('You learned:');
    console.log('  ✅ Promise typing and inference');
    console.log('  ✅ Result<T, E> for error handling');
    console.log('  ✅ Promise combinators (all, race)');
    console.log('  ✅ Async iterators for streaming');
    console.log('  ✅ Retry logic with exponential backoff');
    console.log('  ✅ Task queue for concurrency control');
    console.log('  ✅ Timeout wrapper for reliability');
    console.log('  ✅ Async cache with deduplication');
    console.log('  ✅ Debounce and throttle');
    console.log('  ✅ Real-world API client patterns\n');

    console.log('Next: Complete lib.ts exercises! 🚀\n');
}

main().catch(error => {
    console.error('Demo failed:', error);
    process.exit(1);
});
