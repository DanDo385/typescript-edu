/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 03 - GENERICS & CONSTRAINTS
 * ============================================================================
 *
 * Run: ts-node main.ts (or npx ts-node main.ts)
 * ============================================================================
 */

import {
    identity,
    getProperty,
    Stack,
    Queue,
    LRUCache,
    success,
    failure,
    FormValidator,
} from './solution';

function printSection(title: string) {
    console.log('\n' + '='.repeat(80));
    console.log(`  ${title}`);
    console.log('='.repeat(80) + '\n');
}

function main() {
    console.log('\n🔷 Generics & Constraints - Interactive Demo\n');

    printSection('1. GENERIC FUNCTIONS - Type Preservation');

    const num = identity(42);
    const str = identity("hello");
    const obj = identity({ id: 1, name: "Alice" });

    console.log(`identity(42)      → ${num} (type: number)`);
    console.log(`identity("hello") → ${str} (type: string)`);
    console.log(`identity({...})   → ${JSON.stringify(obj)}`);
    console.log('\n✅ Types are preserved! Zero runtime overhead!');

    printSection('2. GENERIC CONSTRAINTS - Type Safety');

    const user = { id: 1, name: "Alice", age: 30 };

    console.log(`User: ${JSON.stringify(user)}\n`);
    console.log(`getProperty(user, "name") → "${getProperty(user, "name")}"`);
    console.log(`getProperty(user, "age")  → ${getProperty(user, "age")}`);
    console.log('\n❌ getProperty(user, "invalid") → Compile error!');

    printSection('3. GENERIC STACK - LIFO Data Structure');

    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    stack.push(3);

    console.log('Push: 1, 2, 3');
    console.log(`Pop: ${stack.pop()} (last in, first out)`);
    console.log(`Pop: ${stack.pop()}`);
    console.log(`Size: ${stack.size()}`);

    printSection('4. GENERIC QUEUE - FIFO Pattern');

    const queue = new Queue<string>();
    queue.enqueue("first");
    queue.enqueue("second");
    queue.enqueue("third");

    console.log('Enqueue: first, second, third');
    console.log(`Dequeue: ${queue.dequeue()} (first in, first out)`);
    console.log(`Dequeue: ${queue.dequeue()}`);

    printSection('5. LRU CACHE - Efficient Caching');

    const cache = new LRUCache<string, number>(2);
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3); // Evicts "a"

    console.log('Cache with capacity 2:');
    console.log(`get("a"): ${cache.get("a")} (evicted)`);
    console.log(`get("b"): ${cache.get("b")}`);
    console.log(`get("c"): ${cache.get("c")}`);

    printSection('CONCLUSION');

    console.log('You learned:');
    console.log('  ✅ Generic functions preserve types');
    console.log('  ✅ Constraints ensure type safety');
    console.log('  ✅ Generic classes are reusable');
    console.log('  ✅ Zero runtime overhead\n');

    console.log('Next: Complete lib.ts exercises! 🚀\n');
}

main();
