/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 09 - NODE.JS AUTOMATION WITH TYPESCRIPT
 * ============================================================================
 *
 * This file provides an interactive demonstration of Node.js automation
 * with TypeScript. Run this file to see the CLI tool in action!
 *
 * RUN THIS DEMO:
 * ```bash
 * cd 09-nodejs-automation
 * ts-node main.ts
 * ```
 *
 * OR (if ts-node is not installed):
 * ```bash
 * npx ts-node main.ts
 * ```
 *
 * TO USE THE CLI:
 * ```bash
 * ts-node solution.ts --help
 * ```
 *
 * ============================================================================
 */

import {
    buildCLI,
    formatBytes,
    formatDuration,
    ProgressBar,
    getDefaultConfig,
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

function printCode(code: string, language: string = 'bash') {
    console.log(`\`\`\`${language}`);
    console.log(code);
    console.log('```\n');
}

// ============================================================================
// MAIN DEMO
// ============================================================================

async function demonstrateAutomation() {
    console.log('\n🤖 Node.js Automation with TypeScript - Interactive Demo\n');

    printSection('OVERVIEW');

    console.log('This project demonstrates type-safe automation scripts:');
    console.log('  ✅ CLI tool development (Commander.js)');
    console.log('  ✅ File system operations');
    console.log('  ✅ CSV/JSON data processing');
    console.log('  ✅ Batch operations');
    console.log('  ✅ Progress indicators');
    console.log('  ✅ Configuration management\n');

    printSection('CLI TOOL COMMANDS');

    console.log('Available commands:\n');

    printSubsection('backup - Create directory backup');
    printCode(
        `ts-node solution.ts backup \\
  --source ./source-dir \\
  --destination ./backup-dir \\
  --exclude node_modules .git \\
  --verbose`
    );
    console.log('Options:');
    console.log('  -s, --source <path>         Source directory (required)');
    console.log('  -d, --destination <path>    Destination directory (required)');
    console.log('  -e, --exclude <patterns...> Patterns to exclude');
    console.log('  -c, --compress              Compress backup');
    console.log('  --dry-run                   Perform dry run');
    console.log('  -v, --verbose               Verbose output');

    printSubsection('list - List files in directory');
    printCode('ts-node solution.ts list ./my-directory --recursive --pattern "\\.ts$"');
    console.log('Options:');
    console.log('  -r, --recursive       List recursively');
    console.log('  -p, --pattern <regex> Filter by pattern');

    printSubsection('size - Calculate directory size');
    printCode('ts-node solution.ts size ./my-directory');

    printSection('TYPE SAFETY EXAMPLES');

    printSubsection('Example 1: Type-Safe File Operations');
    console.log('TypeScript ensures file paths and operations are type-safe:\n');
    printCode(
        `import { promises as fs } from 'fs';

// Type-safe file information
interface FileInfo {
    path: string;
    name: string;
    extension: string;
    size: number;
    isDirectory: boolean;
    createdAt: Date;
    modifiedAt: Date;
}

async function getFileInfo(filePath: string): Promise<FileInfo> {
    const stats = await fs.stat(filePath);
    const parsedPath = path.parse(filePath);

    return {
        path: filePath,
        name: parsedPath.base,
        extension: parsedPath.ext,
        size: stats.size,
        isDirectory: stats.isDirectory(),
        createdAt: stats.birthtime,
        modifiedAt: stats.mtime,
    };
}

// Usage
const info = await getFileInfo('./myfile.txt');
console.log(info.size);  // TypeScript knows this is a number!
console.log(info.name);   // TypeScript knows this is a string!`,
        'typescript'
    );

    printSubsection('Example 2: Type-Safe CSV Processing');
    console.log('Generic types ensure CSV data matches expected structure:\n');
    printCode(
        `interface User {
    id: string;
    name: string;
    email: string;
    age: number;
}

// Read CSV with type inference
const users = await readCSV<User>('./users.csv');

// TypeScript knows the shape of each record!
users.forEach(user => {
    console.log(user.name);   // ✅ Valid - TypeScript knows .name exists
    console.log(user.email);  // ✅ Valid
    console.log(user.invalid); // ❌ Error - Property doesn't exist
});

// Transform with type safety
await transformCSV<User, { name: string; ageGroup: string }>(
    './input.csv',
    './output.csv',
    (user) => ({
        name: user.name,
        ageGroup: user.age >= 18 ? 'adult' : 'minor',
    })
);`,
        'typescript'
    );

    printSubsection('Example 3: Type-Safe CLI Options');
    console.log('Commander.js with TypeScript for type-safe CLI:\n');
    printCode(
        `interface BackupOptions {
    source: string;
    destination: string;
    exclude?: string[];
    compress?: boolean;
    dryRun?: boolean;
    verbose?: boolean;
}

program
    .command('backup')
    .requiredOption('-s, --source <path>', 'Source directory')
    .requiredOption('-d, --destination <path>', 'Destination directory')
    .option('-e, --exclude <patterns...>', 'Patterns to exclude')
    .option('-c, --compress', 'Compress backup')
    .option('--dry-run', 'Dry run')
    .option('-v, --verbose', 'Verbose output')
    .action(async (options: BackupOptions) => {
        // TypeScript knows the shape of options!
        console.log(options.source);      // ✅ string
        console.log(options.compress);    // ✅ boolean | undefined
        console.log(options.invalid);     // ❌ Error - doesn't exist
    });`,
        'typescript'
    );

    printSection('UTILITY FUNCTIONS');

    printSubsection('formatBytes - Human-readable file sizes');
    console.log('Convert bytes to human-readable format:\n');
    console.log(`  ${formatBytes(1024)} = 1 KB`);
    console.log(`  ${formatBytes(1024 * 1024)} = 1 MB`);
    console.log(`  ${formatBytes(1024 * 1024 * 1024)} = 1 GB`);
    console.log(`  ${formatBytes(1234567890)} = 1.15 GB\n`);

    printSubsection('formatDuration - Human-readable durations');
    console.log('Convert milliseconds to human-readable format:\n');
    console.log(`  ${formatDuration(1000)} = 1s`);
    console.log(`  ${formatDuration(60000)} = 1m 0s`);
    console.log(`  ${formatDuration(3661000)} = 1h 1m 1s\n`);

    printSubsection('ProgressBar - Visual progress indicator');
    console.log('Show progress for long-running operations:\n');
    console.log('Example output:');
    console.log('Copying files [████████████████░░░░░░░░] 67% (67/100)\n');

    printSection('CONFIGURATION MANAGEMENT');

    console.log('Type-safe configuration loading:\n');
    const config = getDefaultConfig();
    printCode(JSON.stringify(config, null, 2), 'json');

    console.log('Usage in code:');
    printCode(
        `const config = await loadConfig('./config.json');

// TypeScript knows the structure!
console.log(config.backup.defaultSource);      // ✅ string
console.log(config.logging.level);             // ✅ 'debug' | 'info' | 'warn' | 'error'
console.log(config.backup.excludePatterns);    // ✅ string[]`,
        'typescript'
    );

    printSection('PERFORMANCE CHARACTERISTICS');

    console.log('Node.js + TypeScript Performance:\n');

    printSubsection('File Operations');
    console.log('Async File I/O:');
    console.log('  • Small files (<1MB): ~1-5ms read/write');
    console.log('  • Medium files (1-10MB): ~10-50ms read/write');
    console.log('  • Large files (100MB+): ~500-2000ms read/write');
    console.log('  • Stream processing: Constant memory usage\n');

    printSubsection('CSV Processing');
    console.log('CSV Parse Performance:');
    console.log('  • 1,000 rows: ~5-10ms');
    console.log('  • 10,000 rows: ~50-100ms');
    console.log('  • 100,000 rows: ~500-1000ms');
    console.log('  • 1,000,000 rows: ~5-10 seconds\n');

    printSubsection('Type Checking');
    console.log('TypeScript Compilation:');
    console.log('  • Type checking: ZERO runtime cost (compile-time only)');
    console.log('  • Generated JavaScript: Identical to hand-written JS');
    console.log('  • No runtime overhead from types\n');

    printSection('COMPARISON WITH OTHER LANGUAGES');

    printSubsection('TypeScript + Node.js');
    console.log('✅ Type safety at compile time');
    console.log('✅ Huge npm ecosystem');
    console.log('✅ Async I/O (non-blocking)');
    console.log('✅ Cross-platform (Windows, macOS, Linux)');
    console.log('⚠️  Single-threaded (use worker threads for CPU-intensive tasks)');
    console.log('⚠️  Slower than compiled languages (Go, Rust)\n');

    printSubsection('Python');
    console.log('✅ Great for scripting');
    console.log('✅ Huge standard library');
    console.log('✅ Easy to learn');
    console.log('⚠️  Dynamic typing (runtime errors)');
    console.log('⚠️  Slower than Node.js for I/O');
    console.log('⚠️  GIL limits multi-threading\n');

    printSubsection('Bash');
    console.log('✅ Built into Unix systems');
    console.log('✅ Great for simple scripts');
    console.log('✅ Pipes and redirection');
    console.log('⚠️  No type safety');
    console.log('⚠️  Error-prone for complex logic');
    console.log('⚠️  Platform-specific\n');

    printSubsection('Go');
    console.log('✅ Fast compilation');
    console.log('✅ Great concurrency');
    console.log('✅ Single binary deployment');
    console.log('⚠️  More verbose than TypeScript');
    console.log('⚠️  Smaller ecosystem than npm\n');

    printSubsection('Rust');
    console.log('✅ Maximum performance');
    console.log('✅ Memory safety without GC');
    console.log('✅ Zero-cost abstractions');
    console.log('⚠️  Steep learning curve');
    console.log('⚠️  Slower development than TypeScript\n');

    console.log('Verdict: TypeScript + Node.js is best for:');
    console.log('  • Cross-platform automation');
    console.log('  • I/O-heavy tasks');
    console.log('  • Rapid development');
    console.log('  • Teams already familiar with JavaScript');

    printSection('BEST PRACTICES');

    console.log('1. Use async/await for file operations');
    console.log('   Avoid blocking the event loop\n');

    console.log('2. Stream large files');
    console.log('   Don\'t load entire files into memory\n');

    console.log('3. Handle errors gracefully');
    console.log('   Use try/catch and provide helpful error messages\n');

    console.log('4. Provide progress feedback');
    console.log('   Users need to know long operations are working\n');

    console.log('5. Use configuration files');
    console.log('   Avoid hardcoding paths and settings\n');

    console.log('6. Validate input');
    console.log('   Check file existence, validate options\n');

    console.log('7. Add --dry-run option');
    console.log('   Let users preview destructive operations\n');

    console.log('8. Make scripts idempotent');
    console.log('   Running twice should be safe\n');

    console.log('9. Log important operations');
    console.log('   Help debugging when things go wrong\n');

    console.log('10. Test with real data');
    console.log('    Edge cases appear in production data');

    printSection('COMMON MISTAKES');

    console.log('❌ Blocking the event loop:\n');
    printCode(
        `// Bad: Synchronous file operations
const data = fs.readFileSync('./large-file.txt');

// Good: Async file operations
const data = await fs.readFile('./large-file.txt');`,
        'typescript'
    );

    console.log('❌ Not handling errors:\n');
    printCode(
        `// Bad: Unhandled promise rejection
await fs.copyFile(source, dest);

// Good: Handle errors
try {
    await fs.copyFile(source, dest);
} catch (error) {
    console.error(\`Failed to copy file: \${error.message}\`);
    process.exit(1);
}`,
        'typescript'
    );

    console.log('❌ Loading large files into memory:\n');
    printCode(
        `// Bad: Load entire file
const content = await fs.readFile('./huge-file.txt', 'utf-8');
const lines = content.split('\\n');

// Good: Stream file line by line
import readline from 'readline';
const fileStream = fs.createReadStream('./huge-file.txt');
const rl = readline.createInterface({ input: fileStream });
for await (const line of rl) {
    // Process line
}`,
        'typescript'
    );

    printSection('EXAMPLE USE CASES');

    console.log('1. Automated Backups');
    console.log('   Schedule regular backups of important directories\n');

    console.log('2. Log Analysis');
    console.log('   Parse and analyze application logs\n');

    console.log('3. Data Processing');
    console.log('   Transform CSV/JSON data in bulk\n');

    console.log('4. File Organization');
    console.log('   Rename, move, or deduplicate files\n');

    console.log('5. Deployment Scripts');
    console.log('   Automate build and deployment processes\n');

    console.log('6. Database Migrations');
    console.log('   Run database schema changes\n');

    console.log('7. Report Generation');
    console.log('   Generate periodic reports from data\n');

    console.log('8. Monitoring Scripts');
    console.log('   Monitor system resources and alert\n');

    console.log('9. File Synchronization');
    console.log('   Keep directories in sync\n');

    console.log('10. Code Generation');
    console.log('    Generate boilerplate code from templates');

    printSection('NEXT STEPS');

    console.log('1. Implement the exercises in lib.ts');
    console.log('2. Build a real automation script for your workflow');
    console.log('3. Add it to your crontab for scheduled execution');
    console.log('4. Move to Project 10: GraphQL + TypeScript\n');

    printSection('USEFUL RESOURCES');

    console.log('Node.js APIs:');
    console.log('  • fs/promises: Async file system operations');
    console.log('  • path: Cross-platform path handling');
    console.log('  • child_process: Run shell commands');
    console.log('  • stream: Stream processing\n');

    console.log('Useful npm Packages:');
    console.log('  • commander: CLI framework');
    console.log('  • csv-parse: CSV parsing');
    console.log('  • archiver: Create ZIP archives');
    console.log('  • dotenv: Environment variables');
    console.log('  • node-cron: Task scheduling');
    console.log('  • chalk: Terminal colors\n');

    console.log('Happy automating! 🤖 🚀\n');
}

// ============================================================================
// RUN DEMO OR CLI
// ============================================================================

async function main() {
    const args = process.argv.slice(2);

    // If no arguments, show demo
    if (args.length === 0) {
        await demonstrateAutomation();
        console.log('\n💡 To use the CLI tool, run with commands:');
        console.log('   ts-node main.ts --help\n');
        return;
    }

    // Otherwise, run the CLI
    const program = buildCLI();
    await program.parseAsync(process.argv);
}

// ============================================================================
// ENTRY POINT
// ============================================================================

if (require.main === module) {
    main().catch((error) => {
        console.error('Error:', error);
        process.exit(1);
    });
}

export { main };
