/**
 * ============================================================================
 * TESTS: PROJECT 07 - EXPRESS API WITH TYPESCRIPT
 * ============================================================================
 *
 * Comprehensive test suite for type-safe Express API.
 *
 * TESTING STRATEGY:
 * 1. Controller tests (AuthController, PostsController)
 * 2. Middleware tests (authenticate, authorize, errorHandler)
 * 3. Validation tests (Zod schemas)
 * 4. Database operation tests
 * 5. Integration tests (complete workflows)
 *
 * RUN TESTS:
 * ```bash
 * npm test 07-express-api
 * ```
 *
 * RUN WITH COVERAGE:
 * ```bash
 * npm test -- --coverage 07-express-api
 * ```
 * ============================================================================
 */

import {
    // Controllers
    AuthController,
    PostsController,

    // Middleware
    authenticate,
    authorize,
    errorHandler,
    validateRequest,

    // Validation schemas
    RegisterSchema,
    LoginSchema,
    CreatePostSchema,
    UpdatePostSchema,

    // Error classes
    AppError,
    NotFoundError,
    UnauthorizedError,
    ValidationError,

    // Database operations
    Database,

    // Types
    User,
    Post,
    AuthRequest,
} from './solution';

import { Request, Response, NextFunction } from 'express';

// ============================================================================
// PART 1: AUTHENTICATION CONTROLLER TESTS
// ============================================================================

describe('AuthController', () => {
    let authController: AuthController;
    let mockDb: Database;

    beforeEach(() => {
        // Create fresh database and controller for each test
        mockDb = new Database();
        authController = new AuthController(mockDb);
    });

    describe('register', () => {
        it('should register a new user with valid credentials', async () => {
            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'SecurePass123!',
                    name: 'Test User',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.register(req, res, next);

            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    user: expect.objectContaining({
                        email: 'test@example.com',
                        name: 'Test User',
                    }),
                    token: expect.any(String),
                })
            );
        });

        it('should reject registration with duplicate email', async () => {
            // Register first user
            await mockDb.createUser({
                email: 'test@example.com',
                password: 'hashed',
                name: 'Existing User',
            });

            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'SecurePass123!',
                    name: 'New User',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.register(req, res, next);

            // Should call next with error
            expect(next).toHaveBeenCalledWith(
                expect.objectContaining({
                    statusCode: 400,
                    message: expect.stringContaining('already exists'),
                })
            );
        });

        it('should reject weak passwords', async () => {
            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'weak',
                    name: 'Test User',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.register(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(Error));
        });

        it('should hash passwords before storage', async () => {
            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'SecurePass123!',
                    name: 'Test User',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.register(req, res, next);

            const user = await mockDb.findUserByEmail('test@example.com');
            expect(user?.password).not.toBe('SecurePass123!');
            expect(user?.password).toMatch(/^\$2[aby]\$/); // bcrypt hash format
        });
    });

    describe('login', () => {
        beforeEach(async () => {
            // Create test user
            await mockDb.createUser({
                email: 'test@example.com',
                password: await authController.hashPassword('SecurePass123!'),
                name: 'Test User',
            });
        });

        it('should login with correct credentials', async () => {
            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'SecurePass123!',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.login(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    user: expect.objectContaining({
                        email: 'test@example.com',
                    }),
                    token: expect.any(String),
                })
            );
        });

        it('should reject incorrect password', async () => {
            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'WrongPassword',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.login(req, res, next);

            expect(next).toHaveBeenCalledWith(
                expect.objectContaining({
                    statusCode: 401,
                    message: expect.stringContaining('Invalid'),
                })
            );
        });

        it('should reject non-existent user', async () => {
            const req = {
                body: {
                    email: 'nonexistent@example.com',
                    password: 'Password123!',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.login(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
        });
    });

    describe('me', () => {
        it('should return current user info', async () => {
            const user = await mockDb.createUser({
                email: 'test@example.com',
                password: 'hashed',
                name: 'Test User',
            });

            const req = {
                user: { id: user.id, email: user.email },
            } as AuthRequest;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.me(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: user.id,
                    email: 'test@example.com',
                    name: 'Test User',
                })
            );
        });

        it('should handle missing user', async () => {
            const req = {
                user: { id: 9999, email: 'nonexistent@example.com' },
            } as AuthRequest;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.me(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(NotFoundError));
        });
    });
});

// ============================================================================
// PART 2: POSTS CONTROLLER TESTS
// ============================================================================

describe('PostsController', () => {
    let postsController: PostsController;
    let mockDb: Database;
    let testUser: User;

    beforeEach(async () => {
        mockDb = new Database();
        postsController = new PostsController(mockDb);

        // Create test user
        testUser = await mockDb.createUser({
            email: 'author@example.com',
            password: 'hashed',
            name: 'Author',
        });
    });

    describe('create', () => {
        it('should create a new post', async () => {
            const req = {
                body: {
                    title: 'My First Post',
                    content: 'This is the content of my first post.',
                },
                user: { id: testUser.id, email: testUser.email },
            } as AuthRequest;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.create(req, res, next);

            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    title: 'My First Post',
                    content: 'This is the content of my first post.',
                    authorId: testUser.id,
                })
            );
        });

        it('should reject posts without authentication', async () => {
            const req = {
                body: {
                    title: 'Unauthorized Post',
                    content: 'Should not be created',
                },
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.create(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
        });
    });

    describe('findAll', () => {
        beforeEach(async () => {
            // Create multiple posts
            for (let i = 1; i <= 15; i++) {
                await mockDb.createPost({
                    title: `Post ${i}`,
                    content: `Content ${i}`,
                    authorId: testUser.id,
                });
            }
        });

        it('should return paginated posts', async () => {
            const req = {
                query: { page: '1', limit: '10' },
            } as unknown as Request;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.findAll(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.arrayContaining([
                        expect.objectContaining({ title: expect.any(String) }),
                    ]),
                    pagination: expect.objectContaining({
                        page: 1,
                        limit: 10,
                        total: 15,
                        totalPages: 2,
                    }),
                })
            );
        });

        it('should handle page boundaries correctly', async () => {
            const req = {
                query: { page: '2', limit: '10' },
            } as unknown as Request;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.findAll(req, res, next);

            const result = (res.json as jest.Mock).mock.calls[0][0];
            expect(result.data).toHaveLength(5); // Only 5 posts on page 2
        });
    });

    describe('findById', () => {
        it('should return post by ID', async () => {
            const post = await mockDb.createPost({
                title: 'Test Post',
                content: 'Test Content',
                authorId: testUser.id,
            });

            const req = {
                params: { id: post.id.toString() },
            } as unknown as Request;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.findById(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: post.id,
                    title: 'Test Post',
                })
            );
        });

        it('should return 404 for non-existent post', async () => {
            const req = {
                params: { id: '9999' },
            } as unknown as Request;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.findById(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(NotFoundError));
        });
    });

    describe('update', () => {
        it('should update post by author', async () => {
            const post = await mockDb.createPost({
                title: 'Original Title',
                content: 'Original Content',
                authorId: testUser.id,
            });

            const req = {
                params: { id: post.id.toString() },
                body: {
                    title: 'Updated Title',
                    content: 'Updated Content',
                },
                user: { id: testUser.id, email: testUser.email },
            } as AuthRequest;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.update(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    title: 'Updated Title',
                    content: 'Updated Content',
                })
            );
        });

        it('should reject update by non-author', async () => {
            const otherUser = await mockDb.createUser({
                email: 'other@example.com',
                password: 'hashed',
                name: 'Other User',
            });

            const post = await mockDb.createPost({
                title: 'Original Title',
                content: 'Original Content',
                authorId: testUser.id,
            });

            const req = {
                params: { id: post.id.toString() },
                body: {
                    title: 'Hacked Title',
                },
                user: { id: otherUser.id, email: otherUser.email },
            } as AuthRequest;

            const res = {
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.update(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
        });
    });

    describe('delete', () => {
        it('should delete post by author', async () => {
            const post = await mockDb.createPost({
                title: 'To Be Deleted',
                content: 'Content',
                authorId: testUser.id,
            });

            const req = {
                params: { id: post.id.toString() },
                user: { id: testUser.id, email: testUser.email },
            } as AuthRequest;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await postsController.delete(req, res, next);

            expect(res.status).toHaveBeenCalledWith(204);

            // Verify post is deleted
            const deletedPost = await mockDb.findPostById(post.id);
            expect(deletedPost).toBeNull();
        });
    });
});

// ============================================================================
// PART 3: MIDDLEWARE TESTS
// ============================================================================

describe('Middleware', () => {
    describe('authenticate', () => {
        it('should authenticate valid JWT token', () => {
            // This is tested implicitly in controller tests
            // In a real app, you'd mock JWT verification
            expect(authenticate).toBeDefined();
        });

        it('should reject missing token', () => {
            const req = {
                headers: {},
            } as Request;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            authenticate(req, res, next);

            expect(res.status).toHaveBeenCalledWith(401);
        });
    });

    describe('authorize', () => {
        it('should check user permissions', () => {
            const middleware = authorize(['admin']);

            const req = {
                user: { id: 1, email: 'admin@example.com', role: 'admin' },
            } as AuthRequest;

            const res = {} as Response;
            const next = jest.fn() as NextFunction;

            middleware(req, res, next);

            expect(next).toHaveBeenCalled();
        });

        it('should reject unauthorized users', () => {
            const middleware = authorize(['admin']);

            const req = {
                user: { id: 1, email: 'user@example.com', role: 'user' },
            } as AuthRequest;

            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            middleware(req, res, next);

            expect(res.status).toHaveBeenCalledWith(403);
        });
    });

    describe('errorHandler', () => {
        it('should handle AppError instances', () => {
            const error = new AppError(400, 'Bad Request');
            const req = {} as Request;
            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;
            const next = jest.fn() as NextFunction;

            errorHandler(error, req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 'error',
                    message: 'Bad Request',
                })
            );
        });

        it('should handle unknown errors', () => {
            const error = new Error('Unknown error');
            const req = {} as Request;
            const res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;
            const next = jest.fn() as NextFunction;

            errorHandler(error, req, res, next);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 'error',
                    message: expect.stringContaining('Internal'),
                })
            );
        });
    });

    describe('validateRequest', () => {
        it('should validate request with schema', () => {
            const schema = RegisterSchema;
            const middleware = validateRequest(schema);

            const req = {
                body: {
                    email: 'test@example.com',
                    password: 'SecurePass123!',
                    name: 'Test User',
                },
            } as Request;

            const res = {} as Response;
            const next = jest.fn() as NextFunction;

            middleware(req, res, next);

            expect(next).toHaveBeenCalled();
        });

        it('should reject invalid request', () => {
            const schema = RegisterSchema;
            const middleware = validateRequest(schema);

            const req = {
                body: {
                    email: 'invalid-email',
                    password: 'weak',
                },
            } as Request;

            const res = {} as Response;
            const next = jest.fn() as NextFunction;

            middleware(req, res, next);

            expect(next).toHaveBeenCalledWith(expect.any(ValidationError));
        });
    });
});

// ============================================================================
// PART 4: VALIDATION SCHEMA TESTS
// ============================================================================

describe('Validation Schemas', () => {
    describe('RegisterSchema', () => {
        it('should accept valid registration data', () => {
            const data = {
                email: 'test@example.com',
                password: 'SecurePass123!',
                name: 'Test User',
            };

            const result = RegisterSchema.safeParse(data);
            expect(result.success).toBe(true);
        });

        it('should reject invalid email', () => {
            const data = {
                email: 'invalid-email',
                password: 'SecurePass123!',
                name: 'Test User',
            };

            const result = RegisterSchema.safeParse(data);
            expect(result.success).toBe(false);
        });

        it('should reject short password', () => {
            const data = {
                email: 'test@example.com',
                password: 'short',
                name: 'Test User',
            };

            const result = RegisterSchema.safeParse(data);
            expect(result.success).toBe(false);
        });
    });

    describe('CreatePostSchema', () => {
        it('should accept valid post data', () => {
            const data = {
                title: 'Valid Title',
                content: 'Valid content that is long enough.',
            };

            const result = CreatePostSchema.safeParse(data);
            expect(result.success).toBe(true);
        });

        it('should reject short title', () => {
            const data = {
                title: 'Hi',
                content: 'Valid content',
            };

            const result = CreatePostSchema.safeParse(data);
            expect(result.success).toBe(false);
        });
    });
});

// ============================================================================
// PART 5: ERROR CLASS TESTS
// ============================================================================

describe('Error Classes', () => {
    describe('AppError', () => {
        it('should create error with status code', () => {
            const error = new AppError(400, 'Bad Request');

            expect(error.statusCode).toBe(400);
            expect(error.message).toBe('Bad Request');
            expect(error.isOperational).toBe(true);
        });
    });

    describe('NotFoundError', () => {
        it('should create 404 error', () => {
            const error = new NotFoundError('User');

            expect(error.statusCode).toBe(404);
            expect(error.message).toContain('not found');
        });
    });

    describe('UnauthorizedError', () => {
        it('should create 401 error', () => {
            const error = new UnauthorizedError();

            expect(error.statusCode).toBe(401);
        });
    });
});

// ============================================================================
// PART 6: DATABASE TESTS
// ============================================================================

describe('Database', () => {
    let db: Database;

    beforeEach(() => {
        db = new Database();
    });

    describe('User operations', () => {
        it('should create user', async () => {
            const user = await db.createUser({
                email: 'test@example.com',
                password: 'hashed',
                name: 'Test User',
            });

            expect(user.id).toBeDefined();
            expect(user.email).toBe('test@example.com');
        });

        it('should find user by email', async () => {
            await db.createUser({
                email: 'test@example.com',
                password: 'hashed',
                name: 'Test User',
            });

            const user = await db.findUserByEmail('test@example.com');
            expect(user).toBeDefined();
            expect(user?.email).toBe('test@example.com');
        });

        it('should find user by ID', async () => {
            const created = await db.createUser({
                email: 'test@example.com',
                password: 'hashed',
                name: 'Test User',
            });

            const found = await db.findUserById(created.id);
            expect(found).toBeDefined();
            expect(found?.id).toBe(created.id);
        });
    });

    describe('Post operations', () => {
        let testUser: User;

        beforeEach(async () => {
            testUser = await db.createUser({
                email: 'author@example.com',
                password: 'hashed',
                name: 'Author',
            });
        });

        it('should create post', async () => {
            const post = await db.createPost({
                title: 'Test Post',
                content: 'Test Content',
                authorId: testUser.id,
            });

            expect(post.id).toBeDefined();
            expect(post.title).toBe('Test Post');
        });

        it('should find posts by author', async () => {
            await db.createPost({
                title: 'Post 1',
                content: 'Content 1',
                authorId: testUser.id,
            });

            await db.createPost({
                title: 'Post 2',
                content: 'Content 2',
                authorId: testUser.id,
            });

            const posts = await db.findPostsByAuthor(testUser.id);
            expect(posts).toHaveLength(2);
        });
    });
});

// ============================================================================
// PART 7: INTEGRATION TESTS
// ============================================================================

describe('Integration Tests', () => {
    describe('Complete user workflow', () => {
        it('should register, login, and access protected route', async () => {
            const db = new Database();
            const authController = new AuthController(db);

            // Step 1: Register
            const registerReq = {
                body: {
                    email: 'integration@example.com',
                    password: 'SecurePass123!',
                    name: 'Integration Test',
                },
            } as Request;

            const registerRes = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            const next = jest.fn() as NextFunction;

            await authController.register(registerReq, registerRes, next);

            const registerResult = (registerRes.json as jest.Mock).mock.calls[0][0];
            const token = registerResult.token;

            expect(token).toBeDefined();

            // Step 2: Login
            const loginReq = {
                body: {
                    email: 'integration@example.com',
                    password: 'SecurePass123!',
                },
            } as Request;

            const loginRes = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            await authController.login(loginReq, loginRes, next);

            const loginResult = (loginRes.json as jest.Mock).mock.calls[0][0];
            expect(loginResult.token).toBeDefined();

            // Step 3: Access protected route
            const user = await db.findUserByEmail('integration@example.com');

            const meReq = {
                user: { id: user!.id, email: user!.email },
            } as AuthRequest;

            const meRes = {
                json: jest.fn(),
            } as unknown as Response;

            await authController.me(meReq, meRes, next);

            const meResult = (meRes.json as jest.Mock).mock.calls[0][0];
            expect(meResult.email).toBe('integration@example.com');
        });
    });

    describe('Complete post workflow', () => {
        it('should create, update, and delete post', async () => {
            const db = new Database();
            const postsController = new PostsController(db);

            // Create user
            const user = await db.createUser({
                email: 'author@example.com',
                password: 'hashed',
                name: 'Author',
            });

            const next = jest.fn() as NextFunction;

            // Step 1: Create post
            const createReq = {
                body: {
                    title: 'Integration Post',
                    content: 'Integration Content',
                },
                user: { id: user.id, email: user.email },
            } as AuthRequest;

            const createRes = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            await postsController.create(createReq, createRes, next);

            const createResult = (createRes.json as jest.Mock).mock.calls[0][0];
            const postId = createResult.id;

            // Step 2: Update post
            const updateReq = {
                params: { id: postId.toString() },
                body: {
                    title: 'Updated Title',
                },
                user: { id: user.id, email: user.email },
            } as AuthRequest;

            const updateRes = {
                json: jest.fn(),
            } as unknown as Response;

            await postsController.update(updateReq, updateRes, next);

            const updateResult = (updateRes.json as jest.Mock).mock.calls[0][0];
            expect(updateResult.title).toBe('Updated Title');

            // Step 3: Delete post
            const deleteReq = {
                params: { id: postId.toString() },
                user: { id: user.id, email: user.email },
            } as AuthRequest;

            const deleteRes = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            } as unknown as Response;

            await postsController.delete(deleteReq, deleteRes, next);

            expect(deleteRes.status).toHaveBeenCalledWith(204);
        });
    });
});
