# Project 07: Express API 🌐 ⭐⭐⭐

> **Build production-ready, type-safe REST APIs with Express and TypeScript**

## 🎯 Learning Objectives

- Type Express requests and responses properly
- Build type-safe middleware chains
- Implement DTO validation with Zod
- Handle errors with typed error classes
- Generate OpenAPI/Swagger documentation
- Apply dependency injection patterns

## 🤔 Why This Matters

Backend APIs are where type safety prevents bugs at scale. A single untyped endpoint can cause:
- Runtime crashes (undefined is not a function)
- Security vulnerabilities (SQL injection, XSS)
- Data corruption (wrong types saved to database)
- Client-side errors (unexpected response format)

**Real-world impact**: Companies like Stripe, Twilio, and Shopify use TypeScript for their APIs because type safety catches bugs before they reach production.

## 📚 What You'll Build

A complete REST API with:
- ✅ User authentication (JWT)
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Input validation (Zod schemas)
- ✅ Error handling (typed error classes)
- ✅ Middleware (auth, logging, validation)
- ✅ OpenAPI documentation (auto-generated)

### API Endpoints

```typescript
POST   /api/auth/register    - Register new user
POST   /api/auth/login        - Login user (returns JWT)
GET    /api/users             - List all users (paginated)
GET    /api/users/:id         - Get user by ID
PUT    /api/users/:id         - Update user
DELETE /api/users/:id         - Delete user
GET    /api/users/:id/posts   - Get user's posts
```

## 💻 Key Patterns

### Type-Safe Request Handlers

```typescript
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

// Request DTO (Data Transfer Object)
const CreateUserDto = z.object({
    email: z.string().email(),
    name: z.string().min(2),
    age: z.number().min(18)
});

type CreateUserDto = z.infer<typeof CreateUserDto>;

// Typed request handler
async function createUser(
    req: Request<{}, {}, CreateUserDto>,
    res: Response<User | ErrorResponse>,
    next: NextFunction
) {
    try {
        // Validate request body
        const dto = CreateUserDto.parse(req.body);

        // Create user (type-safe)
        const user = await userService.create(dto);

        // Type-safe response
        res.status(201).json(user);
    } catch (error) {
        next(error); // Pass to error handler
    }
}
```

### Type-Safe Middleware

```typescript
interface AuthRequest extends Request {
    user?: {
        id: number;
        email: string;
    };
}

function requireAuth(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded as { id: number; email: string };
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
}
```

### Typed Error Handling

```typescript
class AppError extends Error {
    constructor(
        public statusCode: number,
        public message: string,
        public isOperational = true
    ) {
        super(message);
        Error.captureStackTrace(this, this.constructor);
    }
}

class NotFoundError extends AppError {
    constructor(resource: string) {
        super(404, `${resource} not found`);
    }
}

class ValidationError extends AppError {
    constructor(public errors: Record<string, string>) {
        super(400, 'Validation failed');
    }
}

// Global error handler
function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message,
            ...(err instanceof ValidationError && { errors: err.errors })
        });
    }

    // Unknown error
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
}
```

## 🏗️ Project Structure

```
07-express-api/
├── src/
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── middleware/        # Auth, validation, etc.
│   ├── models/            # Data models
│   ├── dto/               # Data transfer objects (Zod schemas)
│   ├── errors/            # Typed error classes
│   ├── types/             # Type definitions
│   ├── utils/             # Helper functions
│   ├── app.ts             # Express app setup
│   └── server.ts          # Server entry point
├── tests/
│   ├── integration/       # API endpoint tests
│   └── unit/              # Unit tests
├── README.md
├── solution.ts            # Comprehensive implementation
└── solution.test.ts       # Full test suite
```

## 🧪 Testing Strategy

```typescript
describe('POST /api/users', () => {
    it('should create user with valid data', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({
                email: 'test@example.com',
                name: 'Test User',
                age: 25
            });

        expect(response.status).toBe(201);
        expect(response.body).toMatchObject({
            email: 'test@example.com',
            name: 'Test User',
            age: 25
        });
    });

    it('should reject invalid email', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({
                email: 'invalid-email',
                name: 'Test User',
                age: 25
            });

        expect(response.status).toBe(400);
        expect(response.body.errors).toHaveProperty('email');
    });
});
```

## 🔧 Technologies

- **Express**: Web framework
- **Zod**: Runtime schema validation
- **JWT**: Authentication
- **TypeORM** (optional): Database ORM
- **Swagger**: API documentation
- **Jest + Supertest**: Testing

## ⚡ Performance Considerations

- **Type checking**: Compile-time only (zero runtime cost)
- **Validation**: Runtime cost (Zod ~1-5ms per request)
- **Middleware**: Sequential execution (optimize order)
- **Error handling**: Try/catch overhead minimal
- **OpenAPI generation**: Build-time only

## 🎓 Common Mistakes

1. **Not typing req.body**: Use generic Request<Params, ResBody, ReqBody>
2. **Skipping validation**: Always validate user input
3. **Exposing internal errors**: Return sanitized error messages
4. **Not using DTOs**: Separate external API from internal models
5. **Forgetting async errors**: Use try/catch or async error handler

## 📖 Learning Resources

- [Express TypeScript Guide](https://expressjs.com/)
- [Zod Documentation](https://zod.dev/)
- [TypeScript Express Best Practices](https://github.com/microsoft/TypeScript-Node-Starter)

## ✅ Success Criteria

After completing this project, you should be able to:
- [ ] Build fully typed REST APIs
- [ ] Implement request/response validation
- [ ] Handle errors with typed error classes
- [ ] Write integration tests for APIs
- [ ] Generate API documentation automatically
- [ ] Apply middleware patterns correctly

## 🎯 Next Steps

1. Implement all API endpoints
2. Add comprehensive tests
3. Deploy to production (optional)
4. Move to Project 08: React + TypeScript

**Time Estimate**: 6-8 hours for complete implementation
**Difficulty**: ⭐⭐⭐ Advanced
**Prerequisites**: Projects 01-06