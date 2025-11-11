/**
 * ============================================================================
 * PROJECT 09: NODE.JS AUTOMATION WITH TYPESCRIPT
 * ============================================================================
 *
 * Complete guide to building CLI tools and automation scripts with TypeScript.
 * This file demonstrates type-safe file operations, CLI building, and more.
 *
 * KEY CONCEPTS:
 * - CLI tool development with Commander.js
 * - Type-safe file system operations
 * - CSV/JSON data processing
 * - Directory traversal and batch operations
 * - Progress indicators and logging
 * - Configuration management
 * - Error handling for automation
 *
 * WHY TYPESCRIPT FOR AUTOMATION MATTERS:
 * - Catch file path errors at compile time
 * - Type-safe configuration parsing
 * - Prevent argument parsing bugs
 * - Safe subprocess communication
 * - Better code completion in IDEs
 *
 * COMPARISON WITH OTHER LANGUAGES:
 * - Python: Great for scripting, but dynamic typing
 * - Bash: Fast but error-prone, no type safety
 * - Go: Fast, but more verbose, steeper learning curve
 * - Ruby: Good for scripting, but slower than Node.js
 *
 * TypeScript + Node.js advantage: Type safety + npm ecosystem!
 * ============================================================================
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import { Command } from 'commander';
import * as csv from 'csv-parse/sync';
import * as csvStringify from 'csv-stringify/sync';

// ============================================================================
// PART 1: FILE SYSTEM OPERATIONS WITH TYPES
// ============================================================================

/**
 * Type-safe file information.
 */
export interface FileInfo {
    path: string;
    name: string;
    extension: string;
    size: number;
    isDirectory: boolean;
    createdAt: Date;
    modifiedAt: Date;
}

/**
 * Get file information with proper typing.
 *
 * PATTERN: Return structured data instead of raw fs.Stats
 */
export async function getFileInfo(filePath: string): Promise<FileInfo> {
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

/**
 * Copy file with progress callback.
 *
 * PATTERN: Use callbacks for progress reporting
 */
export async function copyFile(
    source: string,
    destination: string,
    onProgress?: (bytesWritten: number, totalBytes: number) => void
): Promise<void> {
    const stats = await fs.stat(source);
    const totalBytes = stats.size;

    const readStream = await fs.open(source, 'r');
    const writeStream = await fs.open(destination, 'w');

    try {
        const buffer = Buffer.allocUnsafe(64 * 1024); // 64KB buffer
        let bytesRead = 0;
        let bytesWritten = 0;

        while (bytesRead < totalBytes) {
            const { bytesRead: chunkSize } = await readStream.read(
                buffer,
                0,
                buffer.length,
                bytesRead
            );

            if (chunkSize === 0) break;

            await writeStream.write(buffer, 0, chunkSize);
            bytesRead += chunkSize;
            bytesWritten += chunkSize;

            if (onProgress) {
                onProgress(bytesWritten, totalBytes);
            }
        }
    } finally {
        await readStream.close();
        await writeStream.close();
    }
}

/**
 * Copy directory recursively.
 *
 * PATTERN: Recursive async function with proper error handling
 */
export async function copyDirectory(
    source: string,
    destination: string,
    options: {
        filter?: (path: string) => boolean;
        onProgress?: (current: string) => void;
    } = {}
): Promise<void> {
    await fs.mkdir(destination, { recursive: true });

    const entries = await fs.readdir(source, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(source, entry.name);
        const destPath = path.join(destination, entry.name);

        // Apply filter
        if (options.filter && !options.filter(srcPath)) {
            continue;
        }

        // Report progress
        if (options.onProgress) {
            options.onProgress(srcPath);
        }

        if (entry.isDirectory()) {
            await copyDirectory(srcPath, destPath, options);
        } else {
            await fs.copyFile(srcPath, destPath);
        }
    }
}

/**
 * Find files matching a pattern.
 *
 * PATTERN: Use glob-style patterns with micromatch or implement simple matching
 */
export async function findFiles(
    directory: string,
    pattern: RegExp,
    options: {
        recursive?: boolean;
        maxDepth?: number;
    } = {}
): Promise<string[]> {
    const { recursive = true, maxDepth = Infinity } = options;
    const results: string[] = [];

    async function search(dir: string, depth: number) {
        if (depth > maxDepth) return;

        const entries = await fs.readdir(dir, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);

            if (entry.isDirectory()) {
                if (recursive) {
                    await search(fullPath, depth + 1);
                }
            } else if (pattern.test(entry.name)) {
                results.push(fullPath);
            }
        }
    }

    await search(directory, 0);
    return results;
}

/**
 * Delete directory recursively.
 *
 * PATTERN: Use built-in recursive option (Node.js 14.14+)
 */
export async function deleteDirectory(directory: string): Promise<void> {
    await fs.rm(directory, { recursive: true, force: true });
}

/**
 * Get directory size recursively.
 */
export async function getDirectorySize(directory: string): Promise<number> {
    let totalSize = 0;

    async function traverse(dir: string) {
        const entries = await fs.readdir(dir, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);

            if (entry.isDirectory()) {
                await traverse(fullPath);
            } else {
                const stats = await fs.stat(fullPath);
                totalSize += stats.size;
            }
        }
    }

    await traverse(directory);
    return totalSize;
}

// ============================================================================
// PART 2: CSV PROCESSING WITH TYPES
// ============================================================================

/**
 * Generic CSV reader with type inference.
 *
 * PATTERN: Use generics to type CSV records
 */
export async function readCSV<T extends Record<string, any>>(
    filePath: string,
    options: {
        columns?: boolean;
        delimiter?: string;
        skipEmptyLines?: boolean;
    } = {}
): Promise<T[]> {
    const content = await fs.readFile(filePath, 'utf-8');

    const records = csv.parse(content, {
        columns: options.columns ?? true,
        delimiter: options.delimiter ?? ',',
        skip_empty_lines: options.skipEmptyLines ?? true,
    });

    return records as T[];
}

/**
 * Generic CSV writer.
 *
 * PATTERN: Infer columns from type parameter
 */
export async function writeCSV<T extends Record<string, any>>(
    filePath: string,
    records: T[],
    options: {
        header?: boolean;
        delimiter?: string;
    } = {}
): Promise<void> {
    const csvContent = csvStringify.stringify(records, {
        header: options.header ?? true,
        delimiter: options.delimiter ?? ',',
    });

    await fs.writeFile(filePath, csvContent, 'utf-8');
}

/**
 * Transform CSV data with type safety.
 *
 * PATTERN: Use generic transform function
 */
export async function transformCSV<TInput, TOutput>(
    inputPath: string,
    outputPath: string,
    transform: (record: TInput) => TOutput | null
): Promise<void> {
    const records = await readCSV<TInput>(inputPath);
    const transformed = records
        .map(transform)
        .filter((record): record is TOutput => record !== null);

    await writeCSV(outputPath, transformed);
}

// ============================================================================
// PART 3: JSON PROCESSING WITH TYPES
// ============================================================================

/**
 * Type-safe JSON reader.
 *
 * PATTERN: Use generic type parameter for expected structure
 */
export async function readJSON<T>(filePath: string): Promise<T> {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as T;
}

/**
 * Type-safe JSON writer.
 */
export async function writeJSON<T>(
    filePath: string,
    data: T,
    options: {
        pretty?: boolean;
        indent?: number;
    } = {}
): Promise<void> {
    const jsonContent = options.pretty
        ? JSON.stringify(data, null, options.indent ?? 2)
        : JSON.stringify(data);

    await fs.writeFile(filePath, jsonContent, 'utf-8');
}

/**
 * Merge multiple JSON files.
 *
 * PATTERN: Generic merge with type constraints
 */
export async function mergeJSONFiles<T extends Record<string, any>>(
    files: string[],
    outputPath: string
): Promise<T> {
    const merged = {} as T;

    for (const file of files) {
        const data = await readJSON<T>(file);
        Object.assign(merged, data);
    }

    await writeJSON(outputPath, merged, { pretty: true });
    return merged;
}

// ============================================================================
// PART 4: CLI TOOL WITH COMMANDER.JS
// ============================================================================

/**
 * Backup tool options.
 */
export interface BackupOptions {
    source: string;
    destination: string;
    exclude?: string[];
    compress?: boolean;
    dryRun?: boolean;
    verbose?: boolean;
}

/**
 * Backup statistics.
 */
export interface BackupStats {
    filesProcessed: number;
    totalSize: number;
    duration: number;
    errors: string[];
}

/**
 * Create a backup with type-safe options.
 *
 * PATTERN: Return statistics for reporting
 */
export async function createBackup(
    options: BackupOptions
): Promise<BackupStats> {
    const startTime = Date.now();
    const stats: BackupStats = {
        filesProcessed: 0,
        totalSize: 0,
        duration: 0,
        errors: [],
    };

    try {
        if (options.verbose) {
            console.log(`Creating backup from ${options.source} to ${options.destination}`);
        }

        // Check if source exists
        try {
            await fs.access(options.source);
        } catch {
            throw new Error(`Source directory does not exist: ${options.source}`);
        }

        // Create destination if it doesn't exist
        if (!options.dryRun) {
            await fs.mkdir(options.destination, { recursive: true });
        }

        // Copy files
        await copyDirectory(options.source, options.destination, {
            filter: (filePath) => {
                // Exclude patterns
                if (options.exclude) {
                    const relativePath = path.relative(options.source, filePath);
                    return !options.exclude.some((pattern) =>
                        relativePath.includes(pattern)
                    );
                }
                return true;
            },
            onProgress: async (current) => {
                stats.filesProcessed++;

                if (options.verbose) {
                    console.log(`Processing: ${current}`);
                }

                try {
                    const fileStats = await fs.stat(current);
                    if (!fileStats.isDirectory()) {
                        stats.totalSize += fileStats.size;
                    }
                } catch (error) {
                    stats.errors.push(`Failed to stat ${current}: ${error}`);
                }
            },
        });

        stats.duration = Date.now() - startTime;

        if (options.verbose) {
            console.log(`\nBackup completed:`);
            console.log(`  Files processed: ${stats.filesProcessed}`);
            console.log(`  Total size: ${formatBytes(stats.totalSize)}`);
            console.log(`  Duration: ${stats.duration}ms`);
            if (stats.errors.length > 0) {
                console.log(`  Errors: ${stats.errors.length}`);
            }
        }
    } catch (error) {
        stats.errors.push(`Backup failed: ${error}`);
        throw error;
    }

    return stats;
}

/**
 * Build CLI program with Commander.
 *
 * PATTERN: Type-safe command options
 */
export function buildCLI(): Command {
    const program = new Command();

    program
        .name('backup-cli')
        .description('Type-safe backup CLI tool')
        .version('1.0.0');

    // Backup command
    program
        .command('backup')
        .description('Create a backup of a directory')
        .requiredOption('-s, --source <path>', 'Source directory')
        .requiredOption('-d, --destination <path>', 'Destination directory')
        .option('-e, --exclude <patterns...>', 'Patterns to exclude')
        .option('-c, --compress', 'Compress backup', false)
        .option('--dry-run', 'Perform a dry run without copying files', false)
        .option('-v, --verbose', 'Verbose output', false)
        .action(async (options: BackupOptions) => {
            try {
                await createBackup(options);
            } catch (error) {
                console.error('Backup failed:', error);
                process.exit(1);
            }
        });

    // List command
    program
        .command('list <directory>')
        .description('List files in a directory')
        .option('-r, --recursive', 'List recursively', false)
        .option('-p, --pattern <regex>', 'Filter by pattern')
        .action(async (directory: string, options: { recursive: boolean; pattern?: string }) => {
            try {
                const pattern = options.pattern ? new RegExp(options.pattern) : /.*/;
                const files = await findFiles(directory, pattern, {
                    recursive: options.recursive,
                });

                console.log(`Found ${files.length} files:\n`);
                files.forEach((file) => console.log(file));
            } catch (error) {
                console.error('List failed:', error);
                process.exit(1);
            }
        });

    // Size command
    program
        .command('size <directory>')
        .description('Calculate directory size')
        .action(async (directory: string) => {
            try {
                const size = await getDirectorySize(directory);
                console.log(`Total size: ${formatBytes(size)}`);
            } catch (error) {
                console.error('Size calculation failed:', error);
                process.exit(1);
            }
        });

    return program;
}

// ============================================================================
// PART 5: CONFIGURATION MANAGEMENT
// ============================================================================

/**
 * Application configuration with validation.
 */
export interface AppConfig {
    backup: {
        defaultSource: string;
        defaultDestination: string;
        excludePatterns: string[];
        compress: boolean;
    };
    logging: {
        level: 'debug' | 'info' | 'warn' | 'error';
        file?: string;
    };
}

/**
 * Load configuration from file.
 *
 * PATTERN: Validate configuration structure
 */
export async function loadConfig(configPath: string): Promise<AppConfig> {
    const config = await readJSON<AppConfig>(configPath);

    // Validate configuration
    if (!config.backup || !config.logging) {
        throw new Error('Invalid configuration structure');
    }

    return config;
}

/**
 * Save configuration to file.
 */
export async function saveConfig(
    configPath: string,
    config: AppConfig
): Promise<void> {
    await writeJSON(configPath, config, { pretty: true });
}

/**
 * Get default configuration.
 */
export function getDefaultConfig(): AppConfig {
    return {
        backup: {
            defaultSource: './source',
            defaultDestination: './backup',
            excludePatterns: ['node_modules', '.git', '*.log'],
            compress: false,
        },
        logging: {
            level: 'info',
        },
    };
}

// ============================================================================
// PART 6: BATCH OPERATIONS
// ============================================================================

/**
 * Process files in batches.
 *
 * PATTERN: Parallel execution with concurrency limit
 */
export async function processBatch<T, R>(
    items: T[],
    processor: (item: T) => Promise<R>,
    options: {
        concurrency?: number;
        onProgress?: (completed: number, total: number) => void;
    } = {}
): Promise<R[]> {
    const { concurrency = 5, onProgress } = options;
    const results: R[] = [];
    let completed = 0;

    for (let i = 0; i < items.length; i += concurrency) {
        const batch = items.slice(i, i + concurrency);
        const batchResults = await Promise.all(batch.map(processor));

        results.push(...batchResults);
        completed += batch.length;

        if (onProgress) {
            onProgress(completed, items.length);
        }
    }

    return results;
}

/**
 * Rename files in batch.
 */
export async function batchRename(
    files: string[],
    transform: (filename: string) => string
): Promise<void> {
    await processBatch(files, async (file) => {
        const dir = path.dirname(file);
        const oldName = path.basename(file);
        const newName = transform(oldName);
        const newPath = path.join(dir, newName);

        await fs.rename(file, newPath);
        return newPath;
    });
}

// ============================================================================
// PART 7: PROGRESS INDICATORS
// ============================================================================

/**
 * Simple progress bar.
 *
 * PATTERN: Use console output for CLI progress
 */
export class ProgressBar {
    private current = 0;

    constructor(
        private total: number,
        private width: number = 40,
        private description: string = ''
    ) {}

    update(current: number): void {
        this.current = current;
        this.render();
    }

    increment(): void {
        this.current++;
        this.render();
    }

    private render(): void {{
        const percentage = Math.floor((this.current / this.total) * 100);
        const filled = Math.floor((this.current / this.total) * this.width);
        const empty = this.width - filled;

        const bar = '█'.repeat(filled) + '░'.repeat(empty);
        const line = `\r${this.description} [${bar}] ${percentage}% (${this.current}/${this.total})`;

        process.stdout.write(line);

        if (this.current >= this.total) {
            process.stdout.write('\n');
        }
    }
}

// ============================================================================
// PART 8: UTILITY FUNCTIONS
// ============================================================================

/**
 * Format bytes to human-readable string.
 */
export function formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Format duration to human-readable string.
 */
export function formatDuration(ms: number): string {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
        return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    } else if (minutes > 0) {
        return `${minutes}m ${seconds % 60}s`;
    } else {
        return `${seconds}s`;
    }
}

/**
 * Ensure directory exists.
 */
export async function ensureDirectory(directory: string): Promise<void> {
    await fs.mkdir(directory, { recursive: true });
}

/**
 * Check if path exists.
 */
export async function pathExists(filePath: string): Promise<boolean> {
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
}

// ============================================================================
// EXPORTS FOR TESTING
// ============================================================================

export {
    Command,
};
