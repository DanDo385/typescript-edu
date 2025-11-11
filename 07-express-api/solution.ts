/**
 * ============================================================================
 * PROJECT 07: EXPRESS API WITH TYPESCRIPT
 * ============================================================================
 *
 * Complete REST API implementation with Express and TypeScript.
 * Demonstrates type-safe backend development patterns.
 *
 * KEY CONCEPTS:
 * - Express with TypeScript
 * - Request/Response typing
 * - DTOs (Data Transfer Objects)
 * - Middleware patterns
 * - Error handling
 * - Authentication & Authorization
 * - Validation
 * - Database integration (simulated)
 *
 * WHY TYPE-SAFE APIS MATTER:
 * - Prevent runtime errors at compile time
 * - Self-documenting code
 * - Better IDE autocomplete
 * - Refactoring safety
 * - API contract enforcement
 *
 * COMPARISON WITH OTHER LANGUAGES:
 * - Python FastAPI: Runtime validation with Pydantic
 * - Java Spring: Annotations + compile-time safety
 * - Go Gin: Interface-based, less type safety
 * - Rust Actix: Full compile-time safety
 *
 * TypeScript advantage: Gradual typing + structural types!
 * ============================================================================
 */

import express, {
    Request,
    Response,
    NextFunction,
    RequestHandler,
    ErrorRequestHandler,
} from 'express';

// ============================================================================
// PART 1: DOMAIN MODELS & DTOs
// ============================================================================

/**
 * User entity (database model).
 */
export interface User {
    id: number;
    email: string;
    name: string;
    password: string;  // Hashed in production
    role: 'user' | 'admin';
    createdAt: Date;
}

/**
 * Post entity (database model).
 */
export interface Post {
    id: number;
    title: string;
    content: string;
    authorId: number;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Comment entity.
 */
export interface Comment {
    id: number;
    content: string;
    postId: number;
    authorId: number;
    createdAt: Date;
}

// ============================================================================
// PART 2: DTOs (Data Transfer Objects)
// ============================================================================

/**
 * DTO for user registration.
 */
export interface RegisterDTO {
    email: string;
    name: string;
    password: string;
}

/**
 * DTO for user login.
 */
export interface LoginDTO {
    email: string;
    password: string;
}

/**
 * DTO for user response (no password).
 */
export interface UserDTO {
    id: number;
    email: string;
    name: string;
    role: string;
    createdAt: Date;
}

/**
 * DTO for creating post.
 */
export interface CreatePostDTO {
    title: string;
    content: string;
    published?: boolean;
}

/**
 * DTO for updating post.
 */
export interface UpdatePostDTO {
    title?: string;
    content?: string;
    published?: boolean;
}

/**
 * DTO for post response.
 */
export interface PostDTO {
    id: number;
    title: string;
    content: string;
    author: {
        id: number;
        name: string;
    };
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * DTO for paginated response.
 */
export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}

// ============================================================================
// PART 3: CUSTOM REQUEST TYPES
// ============================================================================

/**
 * Authenticated request with user attached.
 */
export interface AuthenticatedRequest extends Request {
    user?: User;
}

/**
 * Type-safe request with params.
 */
export interface TypedRequest<
    TParams = any,
    TQuery = any,
    TBody = any
> extends Request {
    params: TParams;
    query: TQuery;
    body: TBody;
}

// ============================================================================
// PART 4: SIMULATED DATABASE
// ============================================================================

/**
 * In-memory database (replace with real DB in production).
 */
export class Database {
    private users: User[] = [];
    private posts: Post[] = [];
    private comments: Comment[] = [];

    private userIdCounter = 1;
    private postIdCounter = 1;
    private commentIdCounter = 1;

    // User methods
    createUser(data: RegisterDTO, role: 'user' | 'admin' = 'user'): User {
        const user: User = {
            id: this.userIdCounter++,
            email: data.email,
            name: data.name,
            password: data.password, // In production: hash with bcrypt
            role,
            createdAt: new Date(),
        };
        this.users.push(user);
        return user;
    }

    findUserByEmail(email: string): User | undefined {
        return this.users.find(u => u.email === email);
    }

    findUserById(id: number): User | undefined {
        return this.users.find(u => u.id === id);
    }

    getAllUsers(): User[] {
        return this.users;
    }

    // Post methods
    createPost(authorId: number, data: CreatePostDTO): Post {
        const post: Post = {
            id: this.postIdCounter++,
            title: data.title,
            content: data.content,
            authorId,
            published: data.published ?? false,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.posts.push(post);
        return post;
    }

    findPostById(id: number): Post | undefined {
        return this.posts.find(p => p.id === id);
    }

    getAllPosts(published?: boolean): Post[] {
        if (published === undefined) {
            return this.posts;
        }
        return this.posts.filter(p => p.published === published);
    }

    getPostsByAuthor(authorId: number): Post[] {
        return this.posts.filter(p => p.authorId === authorId);
    }

    updatePost(id: number, data: UpdatePostDTO): Post | undefined {
        const post = this.findPostById(id);
        if (!post) return undefined;

        if (data.title !== undefined) post.title = data.title;
        if (data.content !== undefined) post.content = data.content;
        if (data.published !== undefined) post.published = data.published;
        post.updatedAt = new Date();

        return post;
    }

    deletePost(id: number): boolean {
        const index = this.posts.findIndex(p => p.id === id);
        if (index === -1) return false;
        this.posts.splice(index, 1);
        return true;
    }

    // Comment methods
    createComment(postId: number, authorId: number, content: string): Comment {
        const comment: Comment = {
            id: this.commentIdCounter++,
            content,
            postId,
            authorId,
            createdAt: new Date(),
        };
        this.comments.push(comment);
        return comment;
    }

    getCommentsByPost(postId: number): Comment[] {
        return this.comments.filter(c => c.postId === postId);
    }
}

export const db = new Database();

// ============================================================================
// PART 5: MAPPERS (Entity → DTO)
// ============================================================================

/**
 * Maps User entity to UserDTO (removes password).
 */
export function toUserDTO(user: User): UserDTO {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
    };
}

/**
 * Maps Post entity to PostDTO.
 */
export function toPostDTO(post: Post, author: User): PostDTO {
    return {
        id: post.id,
        title: post.title,
        content: post.content,
        author: {
            id: author.id,
            name: author.name,
        },
        published: post.published,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
    };
}

// ============================================================================
// PART 6: VALIDATION
// ============================================================================

/**
 * Validation error.
 */
export class ValidationError extends Error {
    constructor(
        message: string,
        public field: string,
        public value: any
    ) {
        super(message);
        this.name = 'ValidationError';
    }
}

/**
 * Validates email format.
 */
export function validateEmail(email: string): void {
    if (!email || !email.includes('@')) {
        throw new ValidationError('Invalid email format', 'email', email);
    }
}

/**
 * Validates password strength.
 */
export function validatePassword(password: string): void {
    if (!password || password.length < 6) {
        throw new ValidationError(
            'Password must be at least 6 characters',
            'password',
            password
        );
    }
}

/**
 * Validates RegisterDTO.
 */
export function validateRegisterDTO(data: any): RegisterDTO {
    if (!data.email || !data.name || !data.password) {
        throw new ValidationError(
            'Missing required fields',
            'body',
            data
        );
    }

    validateEmail(data.email);
    validatePassword(data.password);

    if (data.name.length < 2) {
        throw new ValidationError(
            'Name must be at least 2 characters',
            'name',
            data.name
        );
    }

    return data as RegisterDTO;
}

/**
 * Validates CreatePostDTO.
 */
export function validateCreatePostDTO(data: any): CreatePostDTO {
    if (!data.title || !data.content) {
        throw new ValidationError(
            'Title and content are required',
            'body',
            data
        );
    }

    if (data.title.length < 3) {
        throw new ValidationError(
            'Title must be at least 3 characters',
            'title',
            data.title
        );
    }

    if (data.content.length < 10) {
        throw new ValidationError(
            'Content must be at least 10 characters',
            'content',
            data.content
        );
    }

    return data as CreatePostDTO;
}

// ============================================================================
// PART 7: MIDDLEWARE
// ============================================================================

/**
 * Authentication middleware (JWT simulation).
 */
export function authenticate(): RequestHandler {
    return (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Unauthorized',
                message: 'Missing or invalid authorization header',
            });
        }

        // In production: Verify JWT token
        // For demo: Extract user ID from token
        const token = authHeader.substring(7);
        const userId = parseInt(token, 10);

        const user = db.findUserById(userId);
        if (!user) {
            return res.status(401).json({
                error: 'Unauthorized',
                message: 'Invalid token',
            });
        }

        // Attach user to request
        (req as AuthenticatedRequest).user = user;
        next();
    };
}

/**
 * Authorization middleware (role-based).
 */
export function authorize(...roles: string[]): RequestHandler {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as AuthenticatedRequest).user;

        if (!user) {
            return res.status(401).json({
                error: 'Unauthorized',
                message: 'Authentication required',
            });
        }

        if (!roles.includes(user.role)) {
            return res.status(403).json({
                error: 'Forbidden',
                message: 'Insufficient permissions',
            });
        }

        next();
    };
}

/**
 * Error handling middleware.
 */
export const errorHandler: ErrorRequestHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error:', err);

    if (err instanceof ValidationError) {
        return res.status(400).json({
            error: 'Validation Error',
            message: err.message,
            field: err.field,
        });
    }

    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message,
    });
};

/**
 * Request logger middleware.
 */
export function logger(): RequestHandler {
    return (req: Request, res: Response, next: NextFunction) => {
        const start = Date.now();

        res.on('finish', () => {
            const duration = Date.now() - start;
            console.log(
                `${req.method} ${req.path} ${res.statusCode} ${duration}ms`
            );
        });

        next();
    };
}

// ============================================================================
// PART 8: CONTROLLERS (Route Handlers)
// ============================================================================

/**
 * Auth controller.
 */
export class AuthController {
    /**
     * Register new user.
     * POST /auth/register
     */
    static async register(
        req: Request<{}, {}, RegisterDTO>,
        res: Response
    ): Promise<void> {
        const data = validateRegisterDTO(req.body);

        // Check if user exists
        const existingUser = db.findUserByEmail(data.email);
        if (existingUser) {
            res.status(409).json({
                error: 'Conflict',
                message: 'User already exists',
            });
            return;
        }

        // Create user
        const user = db.createUser(data);

        // Return user DTO (no password)
        res.status(201).json({
            user: toUserDTO(user),
            token: user.id.toString(), // In production: Generate JWT
        });
    }

    /**
     * Login user.
     * POST /auth/login
     */
    static async login(
        req: Request<{}, {}, LoginDTO>,
        res: Response
    ): Promise<void> {
        const { email, password } = req.body;

        // Find user
        const user = db.findUserByEmail(email);
        if (!user || user.password !== password) {
            res.status(401).json({
                error: 'Unauthorized',
                message: 'Invalid credentials',
            });
            return;
        }

        // Return token
        res.json({
            user: toUserDTO(user),
            token: user.id.toString(), // In production: Generate JWT
        });
    }

    /**
     * Get current user.
     * GET /auth/me
     */
    static async me(req: AuthenticatedRequest, res: Response): Promise<void> {
        const user = req.user!;
        res.json({ user: toUserDTO(user) });
    }
}

/**
 * Posts controller.
 */
export class PostsController {
    /**
     * Get all posts.
     * GET /posts?published=true&page=1&pageSize=10
     */
    static async getAll(
        req: TypedRequest<{}, { published?: string; page?: string; pageSize?: string }>,
        res: Response
    ): Promise<void> {
        const published = req.query.published === 'true' ? true :
                          req.query.published === 'false' ? false : undefined;

        const page = parseInt(req.query.page || '1', 10);
        const pageSize = parseInt(req.query.pageSize || '10', 10);

        const allPosts = db.getAllPosts(published);

        // Paginate
        const start = (page - 1) * pageSize;
        const paginatedPosts = allPosts.slice(start, start + pageSize);

        // Map to DTOs
        const postDTOs = paginatedPosts.map(post => {
            const author = db.findUserById(post.authorId)!;
            return toPostDTO(post, author);
        });

        const response: PaginatedResponse<PostDTO> = {
            data: postDTOs,
            page,
            pageSize,
            total: allPosts.length,
            totalPages: Math.ceil(allPosts.length / pageSize),
        };

        res.json(response);
    }

    /**
     * Get post by ID.
     * GET /posts/:id
     */
    static async getById(
        req: TypedRequest<{ id: string }>,
        res: Response
    ): Promise<void> {
        const id = parseInt(req.params.id, 10);
        const post = db.findPostById(id);

        if (!post) {
            res.status(404).json({
                error: 'Not Found',
                message: 'Post not found',
            });
            return;
        }

        const author = db.findUserById(post.authorId)!;
        res.json({ post: toPostDTO(post, author) });
    }

    /**
     * Create post.
     * POST /posts
     */
    static async create(
        req: AuthenticatedRequest & Request<{}, {}, CreatePostDTO>,
        res: Response
    ): Promise<void> {
        const user = req.user!;
        const data = validateCreatePostDTO(req.body);

        const post = db.createPost(user.id, data);

        res.status(201).json({
            post: toPostDTO(post, user),
        });
    }

    /**
     * Update post.
     * PATCH /posts/:id
     */
    static async update(
        req: AuthenticatedRequest & TypedRequest<{ id: string }, {}, UpdatePostDTO>,
        res: Response
    ): Promise<void> {
        const user = req.user!;
        const id = parseInt(req.params.id, 10);

        const post = db.findPostById(id);
        if (!post) {
            res.status(404).json({
                error: 'Not Found',
                message: 'Post not found',
            });
            return;
        }

        // Check ownership
        if (post.authorId !== user.id && user.role !== 'admin') {
            res.status(403).json({
                error: 'Forbidden',
                message: 'You can only update your own posts',
            });
            return;
        }

        const updatedPost = db.updatePost(id, req.body);
        res.json({ post: toPostDTO(updatedPost!, user) });
    }

    /**
     * Delete post.
     * DELETE /posts/:id
     */
    static async delete(
        req: AuthenticatedRequest & TypedRequest<{ id: string }>,
        res: Response
    ): Promise<void> {
        const user = req.user!;
        const id = parseInt(req.params.id, 10);

        const post = db.findPostById(id);
        if (!post) {
            res.status(404).json({
                error: 'Not Found',
                message: 'Post not found',
            });
            return;
        }

        // Check ownership
        if (post.authorId !== user.id && user.role !== 'admin') {
            res.status(403).json({
                error: 'Forbidden',
                message: 'You can only delete your own posts',
            });
            return;
        }

        db.deletePost(id);
        res.status(204).send();
    }
}

// ============================================================================
// PART 9: ROUTES
// ============================================================================

/**
 * Auth routes.
 */
export function authRoutes(): express.Router {
    const router = express.Router();

    router.post('/register', (req, res) => AuthController.register(req, res));
    router.post('/login', (req, res) => AuthController.login(req, res));
    router.get('/me', authenticate(), (req, res) => AuthController.me(req as AuthenticatedRequest, res));

    return router;
}

/**
 * Posts routes.
 */
export function postsRoutes(): express.Router {
    const router = express.Router();

    router.get('/', (req, res) => PostsController.getAll(req, res));
    router.get('/:id', (req, res) => PostsController.getById(req, res));
    router.post('/', authenticate(), (req, res) => PostsController.create(req as AuthenticatedRequest, res));
    router.patch('/:id', authenticate(), (req, res) => PostsController.update(req as AuthenticatedRequest, res));
    router.delete('/:id', authenticate(), (req, res) => PostsController.delete(req as AuthenticatedRequest, res));

    return router;
}

// ============================================================================
// PART 10: APPLICATION
// ============================================================================

/**
 * Creates and configures Express application.
 */
export function createApp(): express.Application {
    const app = express();

    // Middleware
    app.use(express.json());
    app.use(logger());

    // Routes
    app.use('/auth', authRoutes());
    app.use('/posts', postsRoutes());

    // Health check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', timestamp: new Date() });
    });

    // Error handler (must be last)
    app.use(errorHandler);

    return app;
}

/**
 * Starts the server.
 */
export function startServer(port: number = 3000): void {
    const app = createApp();

    app.listen(port, () => {
        console.log(`🚀 Server running on http://localhost:${port}`);
    });
}

/**
 * ============================================================================
 * BEST PRACTICES
 * ============================================================================
 *
 * 1. Type all requests/responses
 *    ✓ Use: TypedRequest<TParams, TQuery, TBody>
 *    ✗ Avoid: any or untyped Request
 *
 * 2. Use DTOs for data transfer
 *    ✓ Separate domain models from API contracts
 *    ✓ Never expose passwords or sensitive data
 *
 * 3. Validate all inputs
 *    ✓ Validate early (at entry points)
 *    ✓ Use validation libraries (Zod, Joi, class-validator)
 *
 * 4. Handle errors consistently
 *    ✓ Use error middleware
 *    ✓ Return proper HTTP status codes
 *
 * 5. Use middleware for cross-cutting concerns
 *    ✓ Authentication, logging, error handling
 *
 * 6. Follow REST conventions
 *    ✓ GET /resources (list)
 *    ✓ GET /resources/:id (get one)
 *    ✓ POST /resources (create)
 *    ✓ PATCH/PUT /resources/:id (update)
 *    ✓ DELETE /resources/:id (delete)
 * ============================================================================
 */
