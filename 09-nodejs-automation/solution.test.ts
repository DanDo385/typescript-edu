/**
 * ============================================================================
 * TESTS: PROJECT 09 - NODE.JS AUTOMATION WITH TYPESCRIPT
 * ============================================================================
 *
 * Comprehensive test suite for Node.js automation scripts.
 *
 * TESTING STRATEGY:
 * 1. File system operation tests
 * 2. CSV processing tests
 * 3. JSON processing tests
 * 4. CLI command tests
 * 5. Configuration management tests
 * 6. Batch operation tests
 *
 * RUN TESTS:
 * ```bash
 * npm test 09-nodejs-automation
 * ```
 *
 * RUN WITH COVERAGE:
 * ```bash
 * npm test -- --coverage 09-nodejs-automation
 * ```
 * ============================================================================
 */

import { promises as fs } from 'fs';
import * as path from 'path';
import * as os from 'os';
import {
    getFileInfo,
    copyFile,
    copyDirectory,
    findFiles,
    deleteDirectory,
    getDirectorySize,
    readCSV,
    writeCSV,
    transformCSV,
    readJSON,
    writeJSON,
    mergeJSONFiles,
    createBackup,
    BackupOptions,
    loadConfig,
    saveConfig,
    getDefaultConfig,
    AppConfig,
    processBatch,
    batchRename,
    ProgressBar,
    formatBytes,
    formatDuration,
    ensureDirectory,
    pathExists,
    buildCLI,
} from './solution';

// ============================================================================
// TEST SETUP
// ============================================================================

let tempDir: string;

beforeEach(async () => {
    // Create temporary directory for tests
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'test-'));
});

afterEach(async () => {
    // Clean up temporary directory
    try {
        await fs.rm(tempDir, { recursive: true, force: true });
    } catch (error) {
        // Ignore cleanup errors
    }
});

// ============================================================================
// PART 1: FILE SYSTEM TESTS
// ============================================================================

describe('File System Operations', () => {
    describe('getFileInfo', () => {
        it('should return file information', async () => {
            const testFile = path.join(tempDir, 'test.txt');
            await fs.writeFile(testFile, 'test content');

            const info = await getFileInfo(testFile);

            expect(info.name).toBe('test.txt');
            expect(info.extension).toBe('.txt');
            expect(info.size).toBeGreaterThan(0);
            expect(info.isDirectory).toBe(false);
            expect(info.createdAt).toBeInstanceOf(Date);
            expect(info.modifiedAt).toBeInstanceOf(Date);
        });

        it('should detect directories', async () => {
            const testDir = path.join(tempDir, 'testdir');
            await fs.mkdir(testDir);

            const info = await getFileInfo(testDir);

            expect(info.isDirectory).toBe(true);
        });
    });

    describe('copyFile', () => {
        it('should copy file', async () => {
            const source = path.join(tempDir, 'source.txt');
            const dest = path.join(tempDir, 'dest.txt');
            const content = 'test content';

            await fs.writeFile(source, content);
            await copyFile(source, dest);

            const copiedContent = await fs.readFile(dest, 'utf-8');
            expect(copiedContent).toBe(content);
        });

        it('should report progress', async () => {
            const source = path.join(tempDir, 'source.txt');
            const dest = path.join(tempDir, 'dest.txt');
            const content = 'x'.repeat(1000);

            await fs.writeFile(source, content);

            const progressCalls: Array<[number, number]> = [];
            await copyFile(source, dest, (written, total) => {
                progressCalls.push([written, total]);
            });

            expect(progressCalls.length).toBeGreaterThan(0);
            expect(progressCalls[progressCalls.length - 1][0]).toBe(1000);
        });
    });

    describe('copyDirectory', () => {
        it('should copy directory recursively', async () => {
            const source = path.join(tempDir, 'source');
            const dest = path.join(tempDir, 'dest');

            // Create source structure
            await fs.mkdir(source);
            await fs.writeFile(path.join(source, 'file1.txt'), 'content1');
            await fs.mkdir(path.join(source, 'subdir'));
            await fs.writeFile(path.join(source, 'subdir', 'file2.txt'), 'content2');

            await copyDirectory(source, dest);

            // Verify destination
            expect(await pathExists(path.join(dest, 'file1.txt'))).toBe(true);
            expect(await pathExists(path.join(dest, 'subdir', 'file2.txt'))).toBe(true);

            const content1 = await fs.readFile(path.join(dest, 'file1.txt'), 'utf-8');
            expect(content1).toBe('content1');
        });

        it('should filter files', async () => {
            const source = path.join(tempDir, 'source');
            const dest = path.join(tempDir, 'dest');

            await fs.mkdir(source);
            await fs.writeFile(path.join(source, 'include.txt'), 'include');
            await fs.writeFile(path.join(source, 'exclude.log'), 'exclude');

            await copyDirectory(source, dest, {
                filter: (filePath) => !filePath.endsWith('.log'),
            });

            expect(await pathExists(path.join(dest, 'include.txt'))).toBe(true);
            expect(await pathExists(path.join(dest, 'exclude.log'))).toBe(false);
        });
    });

    describe('findFiles', () => {
        beforeEach(async () => {
            // Create test structure
            await fs.mkdir(path.join(tempDir, 'dir1'));
            await fs.mkdir(path.join(tempDir, 'dir2'));
            await fs.writeFile(path.join(tempDir, 'file1.txt'), '');
            await fs.writeFile(path.join(tempDir, 'file2.js'), '');
            await fs.writeFile(path.join(tempDir, 'dir1', 'file3.txt'), '');
            await fs.writeFile(path.join(tempDir, 'dir2', 'file4.txt'), '');
        });

        it('should find files matching pattern', async () => {
            const files = await findFiles(tempDir, /\.txt$/);
            expect(files.length).toBe(3);
        });

        it('should find files non-recursively', async () => {
            const files = await findFiles(tempDir, /\.txt$/, { recursive: false });
            expect(files.length).toBe(1);
            expect(files[0]).toContain('file1.txt');
        });

        it('should respect max depth', async () => {
            const files = await findFiles(tempDir, /\.txt$/, { maxDepth: 0 });
            expect(files.length).toBe(1);
        });
    });

    describe('getDirectorySize', () => {
        it('should calculate directory size', async () => {
            await fs.writeFile(path.join(tempDir, 'file1.txt'), 'x'.repeat(100));
            await fs.writeFile(path.join(tempDir, 'file2.txt'), 'x'.repeat(200));

            const size = await getDirectorySize(tempDir);
            expect(size).toBe(300);
        });

        it('should include subdirectories', async () => {
            await fs.mkdir(path.join(tempDir, 'subdir'));
            await fs.writeFile(path.join(tempDir, 'file1.txt'), 'x'.repeat(100));
            await fs.writeFile(path.join(tempDir, 'subdir', 'file2.txt'), 'x'.repeat(200));

            const size = await getDirectorySize(tempDir);
            expect(size).toBe(300);
        });
    });
});

// ============================================================================
// PART 2: CSV PROCESSING TESTS
// ============================================================================

describe('CSV Processing', () => {
    interface TestRecord {
        id: string;
        name: string;
        age: string;
    }

    describe('readCSV', () => {
        it('should read CSV file', async () => {
            const csvPath = path.join(tempDir, 'test.csv');
            const csvContent = 'id,name,age\n1,Alice,25\n2,Bob,30';
            await fs.writeFile(csvPath, csvContent);

            const records = await readCSV<TestRecord>(csvPath);

            expect(records).toHaveLength(2);
            expect(records[0]).toEqual({ id: '1', name: 'Alice', age: '25' });
            expect(records[1]).toEqual({ id: '2', name: 'Bob', age: '30' });
        });

        it('should handle custom delimiter', async () => {
            const csvPath = path.join(tempDir, 'test.csv');
            const csvContent = 'id;name;age\n1;Alice;25';
            await fs.writeFile(csvPath, csvContent);

            const records = await readCSV<TestRecord>(csvPath, { delimiter: ';' });

            expect(records).toHaveLength(1);
            expect(records[0].name).toBe('Alice');
        });
    });

    describe('writeCSV', () => {
        it('should write CSV file', async () => {
            const csvPath = path.join(tempDir, 'output.csv');
            const records: TestRecord[] = [
                { id: '1', name: 'Alice', age: '25' },
                { id: '2', name: 'Bob', age: '30' },
            ];

            await writeCSV(csvPath, records);

            const content = await fs.readFile(csvPath, 'utf-8');
            expect(content).toContain('Alice');
            expect(content).toContain('Bob');
        });
    });

    describe('transformCSV', () => {
        it('should transform CSV data', async () => {
            const inputPath = path.join(tempDir, 'input.csv');
            const outputPath = path.join(tempDir, 'output.csv');

            await fs.writeFile(inputPath, 'id,name,age\n1,Alice,25\n2,Bob,30');

            await transformCSV<TestRecord, { id: string; upperName: string }>(
                inputPath,
                outputPath,
                (record) => ({
                    id: record.id,
                    upperName: record.name.toUpperCase(),
                })
            );

            const result = await readCSV<{ id: string; upperName: string }>(outputPath);
            expect(result[0].upperName).toBe('ALICE');
        });

        it('should filter null results', async () => {
            const inputPath = path.join(tempDir, 'input.csv');
            const outputPath = path.join(tempDir, 'output.csv');

            await fs.writeFile(inputPath, 'id,name,age\n1,Alice,25\n2,Bob,15');

            await transformCSV<TestRecord, TestRecord>(
                inputPath,
                outputPath,
                (record) => (parseInt(record.age) >= 18 ? record : null)
            );

            const result = await readCSV<TestRecord>(outputPath);
            expect(result).toHaveLength(1);
            expect(result[0].name).toBe('Alice');
        });
    });
});

// ============================================================================
// PART 3: JSON PROCESSING TESTS
// ============================================================================

describe('JSON Processing', () => {
    interface TestData {
        name: string;
        value: number;
    }

    describe('readJSON', () => {
        it('should read JSON file', async () => {
            const jsonPath = path.join(tempDir, 'test.json');
            const data: TestData = { name: 'test', value: 42 };
            await fs.writeFile(jsonPath, JSON.stringify(data));

            const result = await readJSON<TestData>(jsonPath);

            expect(result).toEqual(data);
        });
    });

    describe('writeJSON', () => {
        it('should write JSON file', async () => {
            const jsonPath = path.join(tempDir, 'output.json');
            const data: TestData = { name: 'test', value: 42 };

            await writeJSON(jsonPath, data);

            const content = await fs.readFile(jsonPath, 'utf-8');
            const parsed = JSON.parse(content);
            expect(parsed).toEqual(data);
        });

        it('should write pretty JSON', async () => {
            const jsonPath = path.join(tempDir, 'output.json');
            const data: TestData = { name: 'test', value: 42 };

            await writeJSON(jsonPath, data, { pretty: true });

            const content = await fs.readFile(jsonPath, 'utf-8');
            expect(content).toContain('\n');
            expect(content).toContain('  ');
        });
    });

    describe('mergeJSONFiles', () => {
        it('should merge multiple JSON files', async () => {
            const file1 = path.join(tempDir, 'file1.json');
            const file2 = path.join(tempDir, 'file2.json');
            const output = path.join(tempDir, 'merged.json');

            await fs.writeFile(file1, JSON.stringify({ a: 1, b: 2 }));
            await fs.writeFile(file2, JSON.stringify({ c: 3, d: 4 }));

            const result = await mergeJSONFiles([file1, file2], output);

            expect(result).toEqual({ a: 1, b: 2, c: 3, d: 4 });
        });
    });
});

// ============================================================================
// PART 4: BACKUP TESTS
// ============================================================================

describe('Backup Operations', () => {
    describe('createBackup', () => {
        it('should create backup', async () => {
            const source = path.join(tempDir, 'source');
            const dest = path.join(tempDir, 'backup');

            await fs.mkdir(source);
            await fs.writeFile(path.join(source, 'file1.txt'), 'content');

            const options: BackupOptions = {
                source,
                destination: dest,
                verbose: false,
            };

            const stats = await createBackup(options);

            expect(stats.filesProcessed).toBeGreaterThan(0);
            expect(await pathExists(path.join(dest, 'file1.txt'))).toBe(true);
        });

        it('should exclude patterns', async () => {
            const source = path.join(tempDir, 'source');
            const dest = path.join(tempDir, 'backup');

            await fs.mkdir(source);
            await fs.writeFile(path.join(source, 'include.txt'), 'include');
            await fs.writeFile(path.join(source, 'exclude.log'), 'exclude');

            const options: BackupOptions = {
                source,
                destination: dest,
                exclude: ['.log'],
                verbose: false,
            };

            await createBackup(options);

            expect(await pathExists(path.join(dest, 'include.txt'))).toBe(true);
            expect(await pathExists(path.join(dest, 'exclude.log'))).toBe(false);
        });

        it('should handle dry run', async () => {
            const source = path.join(tempDir, 'source');
            const dest = path.join(tempDir, 'backup');

            await fs.mkdir(source);
            await fs.writeFile(path.join(source, 'file.txt'), 'content');

            const options: BackupOptions = {
                source,
                destination: dest,
                dryRun: true,
                verbose: false,
            };

            await createBackup(options);

            // Destination should not be created in dry run
            expect(await pathExists(dest)).toBe(false);
        });
    });
});

// ============================================================================
// PART 5: CONFIGURATION TESTS
// ============================================================================

describe('Configuration Management', () => {
    describe('getDefaultConfig', () => {
        it('should return default configuration', () => {
            const config = getDefaultConfig();

            expect(config.backup).toBeDefined();
            expect(config.logging).toBeDefined();
            expect(config.logging.level).toBe('info');
        });
    });

    describe('loadConfig and saveConfig', () => {
        it('should save and load configuration', async () => {
            const configPath = path.join(tempDir, 'config.json');
            const config = getDefaultConfig();

            await saveConfig(configPath, config);
            const loaded = await loadConfig(configPath);

            expect(loaded).toEqual(config);
        });

        it('should validate configuration structure', async () => {
            const configPath = path.join(tempDir, 'invalid.json');
            await fs.writeFile(configPath, JSON.stringify({ invalid: true }));

            await expect(loadConfig(configPath)).rejects.toThrow();
        });
    });
});

// ============================================================================
// PART 6: BATCH OPERATION TESTS
// ============================================================================

describe('Batch Operations', () => {
    describe('processBatch', () => {
        it('should process items in batches', async () => {
            const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
            const processor = async (item: number) => item * 2;

            const results = await processBatch(items, processor, { concurrency: 3 });

            expect(results).toHaveLength(10);
            expect(results[0]).toBe(2);
            expect(results[9]).toBe(20);
        });

        it('should report progress', async () => {
            const items = [1, 2, 3, 4, 5];
            const progressCalls: Array<[number, number]> = [];

            await processBatch(
                items,
                async (item) => item,
                {
                    concurrency: 2,
                    onProgress: (completed, total) => {
                        progressCalls.push([completed, total]);
                    },
                }
            );

            expect(progressCalls.length).toBeGreaterThan(0);
            expect(progressCalls[progressCalls.length - 1]).toEqual([5, 5]);
        });
    });

    describe('batchRename', () => {
        it('should rename files in batch', async () => {
            const files = [
                path.join(tempDir, 'file1.txt'),
                path.join(tempDir, 'file2.txt'),
            ];

            for (const file of files) {
                await fs.writeFile(file, 'content');
            }

            await batchRename(files, (name) => name.replace('.txt', '.md'));

            expect(await pathExists(path.join(tempDir, 'file1.md'))).toBe(true);
            expect(await pathExists(path.join(tempDir, 'file2.md'))).toBe(true);
            expect(await pathExists(path.join(tempDir, 'file1.txt'))).toBe(false);
        });
    });
});

// ============================================================================
// PART 7: UTILITY TESTS
// ============================================================================

describe('Utility Functions', () => {
    describe('formatBytes', () => {
        it('should format bytes', () => {
            expect(formatBytes(0)).toBe('0 Bytes');
            expect(formatBytes(1024)).toBe('1 KB');
            expect(formatBytes(1024 * 1024)).toBe('1 MB');
            expect(formatBytes(1024 * 1024 * 1024)).toBe('1 GB');
        });
    });

    describe('formatDuration', () => {
        it('should format duration', () => {
            expect(formatDuration(1000)).toBe('1s');
            expect(formatDuration(60000)).toBe('1m 0s');
            expect(formatDuration(3600000)).toBe('1h 0m 0s');
        });
    });

    describe('pathExists', () => {
        it('should check if path exists', async () => {
            const existingFile = path.join(tempDir, 'exists.txt');
            await fs.writeFile(existingFile, 'content');

            expect(await pathExists(existingFile)).toBe(true);
            expect(await pathExists(path.join(tempDir, 'notexists.txt'))).toBe(false);
        });
    });

    describe('ensureDirectory', () => {
        it('should create directory if it does not exist', async () => {
            const dir = path.join(tempDir, 'newdir');

            await ensureDirectory(dir);

            expect(await pathExists(dir)).toBe(true);
        });

        it('should not fail if directory exists', async () => {
            const dir = path.join(tempDir, 'existingdir');
            await fs.mkdir(dir);

            await ensureDirectory(dir);

            expect(await pathExists(dir)).toBe(true);
        });
    });
});

// ============================================================================
// PART 8: CLI TESTS
// ============================================================================

describe('CLI', () => {
    describe('buildCLI', () => {
        it('should create CLI program', () => {
            const program = buildCLI();

            expect(program.name()).toBe('backup-cli');
            expect(program.version()).toBe('1.0.0');
        });
    });
});

// ============================================================================
// PART 9: PROGRESS BAR TESTS
// ============================================================================

describe('ProgressBar', () => {
    it('should create progress bar', () => {
        const progressBar = new ProgressBar(100);
        expect(progressBar).toBeDefined();
    });

    it('should update progress', () => {
        const progressBar = new ProgressBar(100);
        progressBar.update(50);
        progressBar.increment();
        // Visual test - just ensure no errors
    });
});
