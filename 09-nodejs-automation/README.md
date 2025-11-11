# Project 09: Node.js Automation 🤖 ⭐⭐

> **Build reliable CLI tools and automation scripts with TypeScript**

## 🎯 Learning Objectives

- Type file system operations properly
- Build CLI tools with Commander.js
- Handle child processes with types
- Process streams type-safely
- Manage configuration files
- Implement error handling patterns

## 🤔 Why This Matters

DevOps scripts and CLI tools benefit hugely from type safety:
- Prevent file path errors
- Type-safe configuration parsing
- Catch argument parsing bugs
- Safe subprocess communication

## 🎯 What You'll Build

A file backup automation CLI tool with:
- ✅ File system operations (copy, move, delete)
- ✅ CLI argument parsing
- ✅ Progress indicators
- ✅ Configuration file support (JSON/YAML)
- ✅ Logging and error handling
- ✅ Parallel file processing

## 💻 Key Patterns

### CLI Tool Setup
```typescript
import { Command } from 'commander';

interface BackupOptions {
    source: string;
    destination: string;
    exclude?: string[];
    compress: boolean;
}

const program = new Command();

program
    .name('backup')
    .description('Backup files with type safety')
    .option('-s, --source <path>', 'Source directory')
    .option('-d, --destination <path>', 'Destination directory')
    .option('-e, --exclude <patterns...>', 'Patterns to exclude')
    .option('-c, --compress', 'Compress backup', false)
    .action(async (options: BackupOptions) => {
        await runBackup(options);
    });

program.parse();
```

### Type-Safe File Operations
```typescript
import { promises as fs } from 'fs';
import * as path from 'path';

async function copyDirectory(source: string, destination: string): Promise<void> {
    await fs.mkdir(destination, { recursive: true });

    const entries = await fs.readdir(source, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(source, entry.name);
        const destPath = path.join(destination, entry.name);

        if (entry.isDirectory()) {
            await copyDirectory(srcPath, destPath);
        } else {
            await fs.copyFile(srcPath, destPath);
        }
    }
}
```

**Time Estimate**: 4-5 hours
**Difficulty**: ⭐⭐ Intermediate
