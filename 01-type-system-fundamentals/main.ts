/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 01 - TYPE SYSTEM FUNDAMENTALS
 * ============================================================================
 *
 * This file provides an interactive demonstration of TypeScript's type system.
 * Run this file to see the concepts in action!
 *
 * RUN THIS DEMO:
 * ```bash
 * cd 01-type-system-fundamentals
 * ts-node main.ts
 * ```
 *
 * OR (if ts-node is not installed):
 * ```bash
 * npx ts-node main.ts
 * ```
 *
 * ============================================================================
 */

import {
    inferenceDemo,
    primitivesDemo,
    processID,
    getStatusMessage,
    createStaff,
} from './solution';

// ============================================================================
// HELPER FUNCTIONS FOR PRETTY PRINTING
// ============================================================================

function printSection(title: string) {
    console.log('\n' + '='.repeat(80));
    console.log(`  ${title}`);
    console.log('='.repeat(80) + '\n');
}

function printSubsection(title: string) {
    console.log(`\n--- ${title} ---\n`);
}

// ============================================================================
// MAIN DEMO
// ============================================================================

function main() {
    console.log('\n🔷 TypeScript Type System Fundamentals - Interactive Demo\n');

    // ========================================================================
    // DEMO 1: TYPE INFERENCE
    // ========================================================================
    printSection('1. TYPE INFERENCE');

    console.log('TypeScript can infer types automatically:\n');

    const inferenceResult = inferenceDemo();

    console.log('let count = 0;');
    console.log(`  → Type: number`);
    console.log(`  → Value: ${inferenceResult.inferred}\n`);

    console.log('const pi = 3.14159;');
    console.log(`  → Type: 3.14159 (literal type!)`);
    console.log(`  → Value: ${inferenceResult.literal}\n`);

    console.log('let message = "Hello, TypeScript!";');
    console.log(`  → Type: string`);
    console.log(`  → Value: ${inferenceResult.message}\n`);

    console.log('const greeting = "Hello";');
    console.log(`  → Type: "Hello" (literal type!)`);
    console.log(`  → Value: ${inferenceResult.greeting}\n`);

    console.log('let numbers = [1, 2, 3];');
    console.log(`  → Type: number[]`);
    console.log(`  → Value: [${inferenceResult.numbers.join(', ')}]\n`);

    console.log('let user = { name: "Alice", age: 25 };');
    console.log(`  → Type: { name: string; age: number; }`);
    console.log(`  → Value: ${JSON.stringify(inferenceResult.user)}\n`);

    console.log('KEY TAKEAWAY: TypeScript infers types from values.');
    console.log('               const gets narrower types than let!');

    // ========================================================================
    // DEMO 2: PRIMITIVE TYPES
    // ========================================================================
    printSection('2. PRIMITIVE TYPES');

    console.log('TypeScript supports all JavaScript primitives:\n');

    const primitivesResult = primitivesDemo();

    console.log(`number:    ${primitivesResult.age} (type: ${typeof primitivesResult.age})`);
    console.log(`string:    "${primitivesResult.name}" (type: ${typeof primitivesResult.name})`);
    console.log(`boolean:   ${primitivesResult.isActive} (type: ${typeof primitivesResult.isActive})`);
    console.log(`null:      ${primitivesResult.nothing} (type: object in JS, but null type in TS)`);
    console.log(`undefined: ${primitivesResult.notDefined} (type: ${typeof primitivesResult.notDefined})`);
    console.log(`symbol:    Symbol(...) (type: ${typeof primitivesResult.id})`);
    console.log(`bigint:    ${primitivesResult.bigNumber}n (type: ${typeof primitivesResult.bigNumber})\n`);

    console.log('KEY TAKEAWAY: TypeScript adds compile-time type checking.');
    console.log('               Runtime types are still JavaScript!');

    // ========================================================================
    // DEMO 3: UNION TYPES
    // ========================================================================
    printSection('3. UNION TYPES');

    console.log('Union types allow a value to be ONE OF several types:\n');

    printSubsection('Example: ID can be string OR number');

    console.log('type ID = string | number;\n');

    const stringID = processID("abc-123");
    console.log(`processID("abc-123")  → "${stringID}"`);

    const numberID = processID(42);
    console.log(`processID(42)         → "${numberID}"\n`);

    console.log('TypeScript uses type narrowing (typeof) to figure out which type it is!');

    printSubsection('Example: Status literal union');

    console.log('type Status = "pending" | "approved" | "rejected";\n');

    console.log(`getStatusMessage("pending")   → "${getStatusMessage("pending")}"`);
    console.log(`getStatusMessage("approved")  → "${getStatusMessage("approved")}"`);
    console.log(`getStatusMessage("rejected")  → "${getStatusMessage("rejected")}"\n`);

    console.log('KEY TAKEAWAY: Union types provide flexibility with type safety.');
    console.log('               String literal unions are great for state machines!');

    // ========================================================================
    // DEMO 4: INTERSECTION TYPES
    // ========================================================================
    printSection('4. INTERSECTION TYPES');

    console.log('Intersection types combine multiple types into ONE:\n');

    printSubsection('Example: Combining Person & Employee');

    console.log('type Person = { name: string; age: number; }');
    console.log('type Employee = { employeeId: number; department: string; }');
    console.log('type Staff = Person & Employee;  // Has ALL properties\n');

    const staff = createStaff(
        { name: "Alice", age: 30 },
        { employeeId: 12345, department: "Engineering" }
    );

    console.log('createStaff(');
    console.log('    { name: "Alice", age: 30 },');
    console.log('    { employeeId: 12345, department: "Engineering" }');
    console.log(');\n');

    console.log(`Result: ${JSON.stringify(staff, null, 2)}\n`);

    console.log('KEY TAKEAWAY: Intersection types enable composition.');
    console.log('               Build complex types from simpler pieces!');

    // ========================================================================
    // DEMO 5: TYPE SAFETY IN ACTION
    // ========================================================================
    printSection('5. TYPE SAFETY IN ACTION');

    console.log('TypeScript prevents bugs at compile time:\n');

    console.log('✅ VALID CODE:');
    console.log('   processID("abc-123")  // OK: string is part of ID union');
    console.log('   processID(42)         // OK: number is part of ID union\n');

    console.log('❌ INVALID CODE (compile errors):');
    console.log('   processID(true)       // Error: boolean not assignable to ID');
    console.log('   processID({})         // Error: object not assignable to ID');
    console.log('   processID()           // Error: expected 1 argument\n');

    console.log('These errors are caught BEFORE the code runs!');
    console.log('No runtime crashes, no production bugs!\n');

    // ========================================================================
    // DEMO 6: PERFORMANCE
    // ========================================================================
    printSection('6. PERFORMANCE CHARACTERISTICS');

    console.log('TypeScript has ZERO runtime overhead:\n');

    // Measure execution time
    const iterations = 100000;
    const start = Date.now();

    for (let i = 0; i < iterations; i++) {
        processID(i);
    }

    const end = Date.now();
    const totalTime = end - start;
    const avgTime = totalTime / iterations;

    console.log(`Executed processID() ${iterations.toLocaleString()} times:`);
    console.log(`  Total time:    ${totalTime}ms`);
    console.log(`  Average time:  ${(avgTime * 1000).toFixed(3)}μs per call\n`);

    console.log('Type checking happens at COMPILE TIME only.');
    console.log('The generated JavaScript is identical to hand-written JS.');
    console.log('Types are completely erased → ZERO overhead!\n');

    // ========================================================================
    // CONCLUSION
    // ========================================================================
    printSection('CONCLUSION');

    console.log('You\'ve learned:');
    console.log('  ✅ Type inference reduces boilerplate');
    console.log('  ✅ Primitive types match JavaScript');
    console.log('  ✅ Union types provide flexible type safety');
    console.log('  ✅ Intersection types enable composition');
    console.log('  ✅ Type checking is compile-time only (zero overhead)');
    console.log('  ✅ TypeScript prevents bugs before code runs\n');

    console.log('Next steps:');
    console.log('  1. Try implementing lib.ts (TODO exercises)');
    console.log('  2. Run tests: npm test 01-type-system-fundamentals');
    console.log('  3. Read solution.ts for deep understanding');
    console.log('  4. Move to Project 02: Advanced Types\n');

    console.log('Happy learning! 🚀\n');
}

// ============================================================================
// RUN THE DEMO
// ============================================================================

main();
