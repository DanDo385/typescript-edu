/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 02 - ADVANCED TYPES
 * ============================================================================
 *
 * Run this to see advanced type transformations in action!
 *
 * RUN: ts-node main.ts (or npx ts-node main.ts)
 * ============================================================================
 */

import {
    MyPartial,
    MyReadonly,
    MyPick,
    MyOmit,
    MyReturnType,
    UnwrapPromise,
} from './solution';

function printSection(title: string) {
    console.log('\n' + '='.repeat(80));
    console.log(`  ${title}`);
    console.log('='.repeat(80) + '\n');
}

function main() {
    console.log('\n🔷 Advanced Types - Interactive Demo\n');

    // ========================================================================
    // DEMO 1: MAPPED TYPES
    // ========================================================================
    printSection('1. MAPPED TYPES - Transform Object Types');

    console.log('Original Type:');
    console.log('interface User {');
    console.log('    id: number;');
    console.log('    name: string;');
    console.log('    email: string;');
    console.log('}\n');

    type User = { id: number; name: string; email: string };

    console.log('Partial<User> - All fields optional:');
    type PartialUser = MyPartial<User>;
    const partialUser: PartialUser = { id: 1 };
    console.log(`✅ Valid: ${JSON.stringify(partialUser)}`);
    console.log('   (Missing fields are OK!)\n');

    console.log('Readonly<User> - All fields immutable:');
    type ReadonlyUser = MyReadonly<User>;
    const readonlyUser: ReadonlyUser = { id: 2, name: "Alice", email: "a@example.com" };
    console.log(`✅ Valid: ${JSON.stringify(readonlyUser)}`);
    console.log('   (Cannot reassign properties)\n');

    console.log('Pick<User, "id" | "name"> - Select specific fields:');
    type UserPreview = MyPick<User, "id" | "name">;
    const preview: UserPreview = { id: 3, name: "Bob" };
    console.log(`✅ Valid: ${JSON.stringify(preview)}`);
    console.log('   (Only id and name allowed)\n');

    console.log('Omit<User, "email"> - Exclude specific fields:');
    type UserWithoutEmail = MyOmit<User, "email">;
    const noEmail: UserWithoutEmail = { id: 4, name: "Charlie" };
    console.log(`✅ Valid: ${JSON.stringify(noEmail)}`);
    console.log('   (email field removed)\n');

    console.log('KEY TAKEAWAY: Mapped types transform objects programmatically!');

    // ========================================================================
    // DEMO 2: CONDITIONAL TYPES
    // ========================================================================
    printSection('2. CONDITIONAL TYPES - Type-Level Logic');

    console.log('Exclude<T, U> - Remove types from union:');
    console.log('type T = "a" | "b" | "c"');
    console.log('type Result = Exclude<T, "a">  // "b" | "c"\n');

    console.log('NonNullable<T> - Remove null/undefined:');
    console.log('type T = string | null | undefined');
    console.log('type Result = NonNullable<T>  // string\n');

    console.log('KEY TAKEAWAY: Conditional types enable type-level if/else logic!');

    // ========================================================================
    // DEMO 3: THE INFER KEYWORD
    // ========================================================================
    printSection('3. INFER - Extract Types Dynamically');

    function getUser() {
        return { id: 1, name: "Alice", email: "alice@example.com" };
    }

    type UserType = MyReturnType<typeof getUser>;
    const user: UserType = { id: 2, name: "Bob", email: "bob@example.com" };

    console.log('ReturnType<T> - Extract function return type:');
    console.log('function getUser() {');
    console.log('    return { id: 1, name: "Alice", email: "..." };');
    console.log('}');
    console.log('');
    console.log('type UserType = ReturnType<typeof getUser>;');
    console.log(`Result: ${JSON.stringify(user)}`);
    console.log('   (Type extracted automatically!)\n');

    async function fetchData() {
        return "data";
    }

    type Data = UnwrapPromise<ReturnType<typeof fetchData>>;
    const data: Data = "unwrapped";

    console.log('UnwrapPromise<T> - Extract Promise resolved type:');
    console.log('async function fetchData() { return "data"; }');
    console.log('');
    console.log('type Data = UnwrapPromise<ReturnType<typeof fetchData>>;');
    console.log(`Result: "${data}"`);
    console.log('   (Promise unwrapped at type level!)\n');

    console.log('KEY TAKEAWAY: infer extracts types from complex patterns!');

    // ========================================================================
    // DEMO 4: REAL-WORLD COMPOSITION
    // ========================================================================
    printSection('4. REAL-WORLD - Composing Transformations');

    console.log('Building a type-safe form system:\n');

    type FormSchema = {
        name: string;
        email: string;
        age: number;
    };

    console.log('1. Form Schema (base type):');
    console.log('   { name: string; email: string; age: number }\n');

    type FormState = MyPartial<FormSchema>;
    console.log('2. Form State (all optional - during editing):');
    console.log('   Partial<FormSchema>\n');

    type FormErrors = Partial<Record<keyof FormSchema, string>>;
    console.log('3. Form Errors (optional error messages):');
    console.log('   Partial<Record<keyof FormSchema, string>>\n');

    const formState: FormState = { name: "Alice" };
    const formErrors: FormErrors = { email: "Invalid email" };

    console.log(`Current State: ${JSON.stringify(formState)}`);
    console.log(`Errors: ${JSON.stringify(formErrors)}\n`);

    console.log('✅ All types derived from FormSchema automatically!');
    console.log('✅ Zero runtime cost - types erased at compile time!');
    console.log('✅ Refactor-safe - change FormSchema, everything updates!');

    // ========================================================================
    // CONCLUSION
    // ========================================================================
    printSection('CONCLUSION');

    console.log('You\'ve learned:');
    console.log('  ✅ Mapped types transform object shapes');
    console.log('  ✅ Conditional types implement type-level logic');
    console.log('  ✅ infer extracts types dynamically');
    console.log('  ✅ Built-in utility types solve common problems');
    console.log('  ✅ Type transformations have zero runtime cost\n');

    console.log('Next steps:');
    console.log('  1. Complete lib.ts exercises');
    console.log('  2. Run tests: npm test 02-advanced-types');
    console.log('  3. Study solution.ts for deep understanding');
    console.log('  4. Move to Project 03: Generics & Constraints\n');

    console.log('Advanced types are TypeScript\'s superpower! 🚀\n');
}

main();
