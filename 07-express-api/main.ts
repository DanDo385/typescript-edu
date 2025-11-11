/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 07 - EXPRESS API WITH TYPESCRIPT
 * ============================================================================
 *
 * This file provides an interactive demonstration of type-safe Express APIs.
 * Run this file to start the API server and see examples!
 *
 * RUN THIS DEMO:
 * ```bash
 * cd 07-express-api
 * ts-node main.ts
 * ```
 *
 * OR (if ts-node is not installed):
 * ```bash
 * npx ts-node main.ts
 * ```
 *
 * THEN TEST WITH CURL:
 * ```bash
 * # Register a user
 * curl -X POST http://localhost:3000/api/auth/register \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"demo@example.com","password":"SecurePass123!","name":"Demo User"}'
 *
 * # Login
 * curl -X POST http://localhost:3000/api/auth/login \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"demo@example.com","password":"SecurePass123!"}'
 *
 * # Get current user (use token from login)
 * curl http://localhost:3000/api/auth/me \
 *   -H "Authorization: Bearer YOUR_TOKEN_HERE"
 * ```
 *
 * ============================================================================
 */

import express, { Express } from 'express';
import {
    createApp,
    AuthController,
    PostsController,
    Database,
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

function printEndpoint(method: string, path: string, description: string) {
    const methodColor = {
        GET: '\x1b[32m',    // Green
        POST: '\x1b[33m',   // Yellow
        PUT: '\x1b[34m',    // Blue
        DELETE: '\x1b[31m', // Red
    }[method] || '\x1b[0m';

    console.log(`${methodColor}${method.padEnd(6)}\x1b[0m ${path.padEnd(30)} - ${description}`);
}

// ============================================================================
// EXAMPLE API REQUESTS
// ============================================================================

async function demonstrateApiUsage() {
    console.log('\n🌐 Express API with TypeScript - Interactive Demo\n');

    printSection('API OVERVIEW');

    console.log('This demo starts a fully functional REST API with:');
    console.log('  ✅ User authentication (JWT)');
    console.log('  ✅ CRUD operations for posts');
    console.log('  ✅ Input validation (Zod)');
    console.log('  ✅ Error handling');
    console.log('  ✅ Type-safe middleware');
    console.log('  ✅ Database integration (in-memory)\n');

    printSection('AVAILABLE ENDPOINTS');

    printSubsection('Authentication');
    printEndpoint('POST', '/api/auth/register', 'Register new user');
    printEndpoint('POST', '/api/auth/login', 'Login user (returns JWT)');
    printEndpoint('GET', '/api/auth/me', 'Get current user (authenticated)');

    printSubsection('Posts');
    printEndpoint('GET', '/api/posts', 'List all posts (paginated)');
    printEndpoint('GET', '/api/posts/:id', 'Get post by ID');
    printEndpoint('POST', '/api/posts', 'Create post (authenticated)');
    printEndpoint('PUT', '/api/posts/:id', 'Update post (author only)');
    printEndpoint('DELETE', '/api/posts/:id', 'Delete post (author only)');

    printSection('EXAMPLE REQUESTS');

    printSubsection('1. Register a new user');
    console.log('curl -X POST http://localhost:3000/api/auth/register \\');
    console.log('  -H "Content-Type: application/json" \\');
    console.log('  -d \'{"email":"demo@example.com","password":"SecurePass123!","name":"Demo User"}\'');
    console.log('\nExpected Response:');
    console.log(JSON.stringify({
        user: {
            id: 1,
            email: 'demo@example.com',
            name: 'Demo User',
            createdAt: new Date().toISOString(),
        },
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }, null, 2));

    printSubsection('2. Login with credentials');
    console.log('curl -X POST http://localhost:3000/api/auth/login \\');
    console.log('  -H "Content-Type: application/json" \\');
    console.log('  -d \'{"email":"demo@example.com","password":"SecurePass123!"}\'');
    console.log('\nExpected Response:');
    console.log(JSON.stringify({
        user: {
            id: 1,
            email: 'demo@example.com',
            name: 'Demo User',
        },
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }, null, 2));

    printSubsection('3. Get current user (authenticated)');
    console.log('curl http://localhost:3000/api/auth/me \\');
    console.log('  -H "Authorization: Bearer YOUR_TOKEN_HERE"');
    console.log('\nExpected Response:');
    console.log(JSON.stringify({
        id: 1,
        email: 'demo@example.com',
        name: 'Demo User',
        createdAt: new Date().toISOString(),
    }, null, 2));

    printSubsection('4. Create a post (authenticated)');
    console.log('curl -X POST http://localhost:3000/api/posts \\');
    console.log('  -H "Content-Type: application/json" \\');
    console.log('  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\');
    console.log('  -d \'{"title":"My First Post","content":"This is the content of my first post."}\'');
    console.log('\nExpected Response:');
    console.log(JSON.stringify({
        id: 1,
        title: 'My First Post',
        content: 'This is the content of my first post.',
        authorId: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    }, null, 2));

    printSubsection('5. List all posts (paginated)');
    console.log('curl "http://localhost:3000/api/posts?page=1&limit=10"');
    console.log('\nExpected Response:');
    console.log(JSON.stringify({
        data: [
            {
                id: 1,
                title: 'My First Post',
                content: 'This is the content of my first post.',
                authorId: 1,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ],
        pagination: {
            page: 1,
            limit: 10,
            total: 1,
            totalPages: 1,
        },
    }, null, 2));

    printSection('TYPE SAFETY EXAMPLES');

    console.log('TypeScript prevents many common API bugs:\n');

    printSubsection('Example 1: Request Body Validation');
    console.log('// TypeScript ensures request body matches schema');
    console.log('const RegisterSchema = z.object({');
    console.log('    email: z.string().email(),');
    console.log('    password: z.string().min(8),');
    console.log('    name: z.string().min(2),');
    console.log('});\n');

    console.log('// Invalid request:');
    console.log('curl -X POST http://localhost:3000/api/auth/register \\');
    console.log('  -H "Content-Type: application/json" \\');
    console.log('  -d \'{"email":"invalid-email","password":"weak"}\'');
    console.log('\n❌ Response: 400 Bad Request');
    console.log(JSON.stringify({
        status: 'error',
        message: 'Validation failed',
        errors: {
            email: 'Invalid email format',
            password: 'Password must be at least 8 characters',
            name: 'Name is required',
        },
    }, null, 2));

    printSubsection('Example 2: Type-Safe Response');
    console.log('// Response types are enforced at compile time');
    console.log('async function login(');
    console.log('    req: Request<{}, {}, LoginDto>,');
    console.log('    res: Response<{ user: User; token: string } | ErrorResponse>');
    console.log(') {');
    console.log('    // TypeScript ensures response matches declared type');
    console.log('    res.json({ user, token });');
    console.log('}\n');

    console.log('// Trying to return wrong type causes compile error:');
    console.log('res.json({ wrong: "type" }); // ❌ Compile error!');

    printSubsection('Example 3: Middleware Type Safety');
    console.log('// Middleware can extend Request with typed properties');
    console.log('interface AuthRequest extends Request {');
    console.log('    user?: { id: number; email: string };');
    console.log('}\n');

    console.log('// Now req.user is fully typed:');
    console.log('function handler(req: AuthRequest, res: Response) {');
    console.log('    const userId = req.user?.id; // Type: number | undefined');
    console.log('    // TypeScript knows the exact shape!');
    console.log('}');

    printSection('ERROR HANDLING');

    console.log('Type-safe error classes provide consistent error responses:\n');

    console.log('class AppError extends Error {');
    console.log('    constructor(');
    console.log('        public statusCode: number,');
    console.log('        public message: string,');
    console.log('        public isOperational = true');
    console.log('    ) {');
    console.log('        super(message);');
    console.log('    }');
    console.log('}\n');

    console.log('Examples:');
    console.log('  • NotFoundError(404) - Resource not found');
    console.log('  • UnauthorizedError(401) - Authentication required');
    console.log('  • ForbiddenError(403) - Insufficient permissions');
    console.log('  • ValidationError(400) - Invalid input');

    printSection('PERFORMANCE CHARACTERISTICS');

    console.log('Type Safety Performance:\n');
    console.log('  Compile Time:');
    console.log('    - Type checking: ~50-200ms for this project');
    console.log('    - Happens once during build');
    console.log('    - Can use incremental builds for faster recompilation\n');

    console.log('  Runtime Performance:');
    console.log('    - Type annotations: ZERO overhead (erased during compilation)');
    console.log('    - Validation (Zod): ~1-5ms per request');
    console.log('    - Middleware: ~0.1-1ms per middleware');
    console.log('    - JWT verification: ~1-3ms per request\n');

    console.log('  Memory:');
    console.log('    - Types: Zero memory (compile-time only)');
    console.log('    - Compiled JavaScript: Same as hand-written JS');
    console.log('    - No runtime type system overhead\n');

    console.log('KEY INSIGHT: TypeScript provides compile-time safety');
    console.log('             with ZERO runtime performance cost!');

    printSection('COMPARISON WITH OTHER LANGUAGES');

    console.log('TypeScript vs Other Backend Languages:\n');

    printSubsection('TypeScript + Express');
    console.log('✅ Gradual typing (can opt out)');
    console.log('✅ Structural types (flexible)');
    console.log('✅ Zero runtime overhead');
    console.log('✅ JavaScript ecosystem (npm)');
    console.log('⚠️  Requires runtime validation (Zod, Yup)');
    console.log('⚠️  Compilation step needed\n');

    printSubsection('Python + FastAPI');
    console.log('✅ Runtime validation with Pydantic');
    console.log('✅ Auto-generated OpenAPI docs');
    console.log('✅ Easy to learn');
    console.log('⚠️  Runtime type checking overhead');
    console.log('⚠️  Dynamic typing limitations\n');

    printSubsection('Java + Spring');
    console.log('✅ Full compile-time safety');
    console.log('✅ Mature ecosystem');
    console.log('✅ Strong tooling');
    console.log('⚠️  Verbose (annotations, boilerplate)');
    console.log('⚠️  Slower development cycle\n');

    printSubsection('Go + Gin');
    console.log('✅ Fast compilation');
    console.log('✅ Great performance');
    console.log('✅ Simple deployment');
    console.log('⚠️  Limited type system');
    console.log('⚠️  No generics (until Go 1.18)\n');

    printSubsection('Rust + Actix');
    console.log('✅ Maximum type safety');
    console.log('✅ Zero-cost abstractions');
    console.log('✅ Memory safety without GC');
    console.log('⚠️  Steep learning curve');
    console.log('⚠️  Slower development\n');

    console.log('TypeScript strikes the best balance of:');
    console.log('  • Type safety');
    console.log('  • Developer productivity');
    console.log('  • Runtime performance');
    console.log('  • Ecosystem maturity');

    printSection('BEST PRACTICES');

    console.log('1. Always validate user input');
    console.log('   Use Zod or similar library for runtime validation\n');

    console.log('2. Use DTOs (Data Transfer Objects)');
    console.log('   Separate external API from internal models\n');

    console.log('3. Type your middleware properly');
    console.log('   Extend Request interface for typed properties\n');

    console.log('4. Implement proper error handling');
    console.log('   Use typed error classes and global error handler\n');

    console.log('5. Use async/await consistently');
    console.log('   Wrap async route handlers with try/catch\n');

    console.log('6. Generate API documentation');
    console.log('   Use OpenAPI/Swagger for auto-generated docs\n');

    console.log('7. Test your API endpoints');
    console.log('   Write integration tests with supertest\n');

    console.log('8. Use dependency injection');
    console.log('   Makes testing easier and code more modular');

    printSection('STARTING THE SERVER');

    console.log('The server is now starting on http://localhost:3000\n');
    console.log('Try the example requests above to test the API!\n');
    console.log('Press Ctrl+C to stop the server.\n');
}

// ============================================================================
// START THE SERVER
// ============================================================================

async function main() {
    // Show the demo information
    await demonstrateApiUsage();

    // Create the Express app
    const app: Express = createApp();
    const PORT = process.env.PORT || 3000;

    // Start the server
    const server = app.listen(PORT, () => {
        printSection('SERVER RUNNING');
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
        console.log(`📚 API endpoints are ready to accept requests\n`);

        console.log('Example requests:');
        console.log('  Registration: POST http://localhost:3000/api/auth/register');
        console.log('  Login:        POST http://localhost:3000/api/auth/login');
        console.log('  Posts:        GET  http://localhost:3000/api/posts\n');

        console.log('Use curl, Postman, or any HTTP client to test the API!\n');
    });

    // Handle graceful shutdown
    process.on('SIGTERM', () => {
        console.log('\n\n🛑 SIGTERM received, shutting down gracefully...');
        server.close(() => {
            console.log('✅ Server closed successfully\n');
            process.exit(0);
        });
    });

    process.on('SIGINT', () => {
        console.log('\n\n🛑 SIGINT received (Ctrl+C), shutting down gracefully...');
        server.close(() => {
            console.log('✅ Server closed successfully\n');
            process.exit(0);
        });
    });
}

// ============================================================================
// RUN THE DEMO
// ============================================================================

if (require.main === module) {
    main().catch((error) => {
        console.error('Failed to start server:', error);
        process.exit(1);
    });
}

export { main };
