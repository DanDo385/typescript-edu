/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 06 - TYPE GUARDS & NARROWING
 * ============================================================================
 *
 * Run: ts-node main.ts (or npx ts-node main.ts)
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
    isUser,
    IUser,
    processUnknownData,
    getArea,
    handleResponse,
    getUserInfo,
    compact,
    handleStatus,
    handleEvent,
    validateEmail,
    validateAge,
    processFieldResult,
    processArrayOrSingle,
} from './solution';

function printSection(title: string) {
    console.log('\n' + '='.repeat(80));
    console.log(`  ${title}`);
    console.log('='.repeat(80) + '\n');
}

function main() {
    console.log('\n🛡️ Type Guards & Narrowing - Interactive Demo\n');

    printSection('1. TYPEOF TYPE GUARDS - Primitive Narrowing');

    console.log('padLeft with number:');
    console.log(`  padLeft('hello', 3) = "${padLeft('hello', 3)}"`);

    console.log('\npadLeft with string:');
    console.log(`  padLeft('world', '>>> ') = "${padLeft('world', '>>> ')}"`);

    console.log('\nformatValue with different types:');
    console.log(`  formatValue('hello')    = ${formatValue('hello')}`);
    console.log(`  formatValue(42)         = ${formatValue(42)}`);
    console.log(`  formatValue(true)       = ${formatValue(true)}`);
    console.log(`  formatValue(null)       = ${formatValue(null)}`);
    console.log(`  formatValue(undefined)  = ${formatValue(undefined)}`);

    console.log('\n💡 typeof narrows union types automatically!');

    printSection('2. INSTANCEOF TYPE GUARDS - Class Hierarchies');

    console.log('Handling different error types:\n');

    const validationErr = new ValidationError('Invalid email', 'email', 'bad@');
    console.log('ValidationError:');
    console.log(`  ${handleError(validationErr)}`);

    const networkErr = new NetworkError('Not found', 404, '/api/users');
    console.log('\nNetworkError:');
    console.log(`  ${handleError(networkErr)}`);

    const genericErr = new Error('Something went wrong');
    console.log('\nGeneric Error:');
    console.log(`  ${handleError(genericErr)}`);

    console.log('\n💡 instanceof works with class constructors!');

    printSection('3. INSTANCEOF WITH DOMAIN CLASSES');

    const user = new User(1, 'Alice', 'alice@example.com');
    const product = new Product(42, 'Laptop', 999);

    console.log('Processing entities:');
    console.log(`  User:    ${processEntity(user)}`);
    console.log(`  Product: ${processEntity(product)}`);

    console.log('\n💡 Type-safe entity handling!');

    printSection('4. CUSTOM TYPE GUARDS - Type Predicates');

    console.log('Processing unknown data with custom type guards:\n');

    const userData: IUser = { id: 1, name: 'Bob', email: 'bob@example.com' };
    console.log('User object:', processUnknownData(userData));

    console.log('String:', processUnknownData('hello'));
    console.log('Number:', processUnknownData(42));
    console.log('Unknown:', processUnknownData(null));

    console.log('\n💡 Custom type guards enable runtime + compile-time safety!');

    printSection('5. DISCRIMINATED UNIONS - Tagged Types');

    console.log('Calculating areas with discriminated unions:\n');

    const circle = { kind: 'circle' as const, radius: 5 };
    const rectangle = { kind: 'rectangle' as const, width: 4, height: 5 };
    const triangle = { kind: 'triangle' as const, base: 6, height: 4 };

    console.log(`Circle (r=5):         ${getArea(circle).toFixed(2)} sq units`);
    console.log(`Rectangle (4x5):      ${getArea(rectangle)} sq units`);
    console.log(`Triangle (b=6, h=4):  ${getArea(triangle)} sq units`);

    console.log('\n💡 Discriminated unions are the most powerful type guard pattern!');
    console.log('   Similar to Rust enums and Haskell ADTs.');

    printSection('6. API RESPONSE HANDLING');

    console.log('Handling different API response states:\n');

    const successResponse = { status: 'success' as const, data: { id: 1, name: 'Alice' } };
    console.log('Success:', handleResponse(successResponse));

    const errorResponse = { status: 'error' as const, error: 'Not found', code: 404 };
    console.log('Error:  ', handleResponse(errorResponse));

    const loadingResponse = { status: 'loading' as const };
    console.log('Loading:', handleResponse(loadingResponse));

    console.log('\n💡 Type-safe state management!');

    printSection('7. IN OPERATOR NARROWING');

    console.log('User role detection:\n');

    const basicUser = { id: 1, name: 'Charlie' };
    const adminUser = {
        id: 2,
        name: 'Diana',
        adminLevel: 5,
        permissions: ['read', 'write', 'delete']
    };

    console.log(getUserInfo(basicUser));
    console.log(getUserInfo(adminUser));

    console.log('\n💡 "in" operator checks property existence!');

    printSection('8. TRUTHINESS NARROWING');

    console.log('Filtering null/undefined values:\n');

    const mixedArray = [1, null, 2, undefined, 3, null, 4];
    console.log('Original:', mixedArray);
    console.log('Compacted:', compact(mixedArray));

    const withFalsy = [0, false, '', null, undefined, 'hello'];
    console.log('\nWith falsy values:', withFalsy);
    console.log('Compacted (keeps 0, false, ""):', compact(withFalsy));

    console.log('\n💡 Truthiness narrowing removes null/undefined!');

    printSection('9. NEVER TYPE & EXHAUSTIVENESS CHECKING');

    console.log('Handling all possible states:\n');

    const statuses = ['idle', 'loading', 'success', 'error'] as const;
    statuses.forEach(status => {
        console.log(`  ${status.padEnd(10)} -> ${handleStatus(status)}`);
    });

    console.log('\n💡 never type ensures all cases are handled!');
    console.log('   If you add a new status, TypeScript will force you to handle it.');

    printSection('10. REAL-WORLD EVENT SYSTEM');

    console.log('Type-safe event handling:\n');

    const events = [
        { type: 'login' as const, userId: 1, timestamp: new Date() },
        { type: 'pageView' as const, url: '/dashboard', timestamp: new Date() },
        { type: 'click' as const, elementId: 'btn-submit', x: 150, y: 300, timestamp: new Date() },
        { type: 'logout' as const, userId: 1, timestamp: new Date() }
    ];

    events.forEach(event => handleEvent(event));

    console.log('\n💡 Discriminated unions perfect for event systems!');

    printSection('11. FORM VALIDATION WITH DISCRIMINATED UNIONS');

    console.log('Validating form fields:\n');

    console.log('Valid email:');
    const email1 = validateEmail('user@example.com');
    console.log(`  ${processFieldResult(email1)}`);

    console.log('\nInvalid email:');
    const email2 = validateEmail('bad-email');
    console.log(`  ${processFieldResult(email2)}`);

    console.log('\nValid age:');
    const age1 = validateAge(25);
    console.log(`  ${processFieldResult(age1)}`);

    console.log('\nInvalid age:');
    const age2 = validateAge(-5);
    console.log(`  ${processFieldResult(age2)}`);

    console.log('\n💡 Result types are safer than throwing exceptions!');

    printSection('12. ARRAY OR SINGLE VALUE HANDLING');

    console.log('Normalizing single values and arrays:\n');

    console.log('Single value:', processArrayOrSingle(42));
    console.log('Array value: ', processArrayOrSingle([1, 2, 3]));
    console.log('Single string:', processArrayOrSingle('hello'));
    console.log('String array:', processArrayOrSingle(['a', 'b', 'c']));

    console.log('\n💡 Type guards enable flexible APIs!');

    printSection('PERFORMANCE: ZERO-COST ABSTRACTIONS');

    console.log('All type guards compile to plain JavaScript:');
    console.log('');
    console.log('  TypeScript: if (typeof x === "string") { ... }');
    console.log('  JavaScript: if (typeof x === "string") { ... }');
    console.log('');
    console.log('  TypeScript: if (x instanceof Error) { ... }');
    console.log('  JavaScript: if (x instanceof Error) { ... }');
    console.log('');
    console.log('  TypeScript: switch (shape.kind) { ... }');
    console.log('  JavaScript: switch (shape.kind) { ... }');
    console.log('');
    console.log('💡 Type guards have ZERO runtime cost!');
    console.log('   Types are erased during compilation.');

    printSection('COMPARISON WITH OTHER LANGUAGES');

    console.log('Type narrowing across languages:\n');

    console.log('TypeScript (automatic narrowing):');
    console.log('  if (typeof x === "string") {');
    console.log('    x.toUpperCase()  // x is string here');
    console.log('  }\n');

    console.log('Python (manual type checking):');
    console.log('  if isinstance(x, str):');
    console.log('    x.upper()  # No compile-time guarantee\n');

    console.log('Rust (pattern matching):');
    console.log('  match value {');
    console.log('    Some(x) => x,');
    console.log('    None => 0');
    console.log('  }\n');

    console.log('Go (type assertion):');
    console.log('  if str, ok := x.(string); ok {');
    console.log('    // use str');
    console.log('  }\n');

    console.log('💡 TypeScript combines best of all worlds:');
    console.log('   • Compile-time safety (Rust)');
    console.log('   • Automatic narrowing (unique to TS)');
    console.log('   • Zero runtime cost (Rust)');
    console.log('   • Flexible type predicates (unique to TS)');

    printSection('CONCLUSION');

    console.log('You learned:');
    console.log('  ✅ typeof guards for primitives');
    console.log('  ✅ instanceof guards for classes');
    console.log('  ✅ Custom type guards with predicates');
    console.log('  ✅ Discriminated unions (tagged unions)');
    console.log('  ✅ in operator narrowing');
    console.log('  ✅ Truthiness narrowing');
    console.log('  ✅ Equality narrowing');
    console.log('  ✅ never type for exhaustiveness');
    console.log('  ✅ Assertion functions');
    console.log('  ✅ Real-world patterns (events, forms, APIs)\n');

    console.log('Next: Complete lib.ts exercises! 🚀\n');
}

main();
