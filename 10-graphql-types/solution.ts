/**
 * ============================================================================
 * PROJECT 10: GRAPHQL + TYPESCRIPT (CAPSTONE PROJECT)
 * ============================================================================
 *
 * Complete guide to building type-safe GraphQL APIs with TypeScript.
 * This capstone project brings together everything from Projects 01-09!
 *
 * KEY CONCEPTS:
 * - GraphQL schema definition
 * - Type-safe resolvers
 * - Context typing
 * - Input validation
 * - Error handling
 * - DataLoader for N+1 problem
 * - Subscriptions (real-time updates)
 * - Integration with Express
 *
 * WHY GRAPHQL + TYPESCRIPT MATTERS:
 * - Schema and types stay in sync automatically
 * - Catch API mismatches at compile time
 * - Full IDE support for queries
 * - Refactor safely across frontend and backend
 * - Self-documenting API
 *
 * COMPARISON WITH REST:
 * - GraphQL: Single endpoint, flexible queries
 * - REST: Multiple endpoints, fixed responses
 * - GraphQL: Strong typing, introspection
 * - REST: Manual documentation
 *
 * This is the CAPSTONE PROJECT that demonstrates mastery of TypeScript!
 * ============================================================================
 */

import express, { Request, Response } from 'express';
import { graphqlHTTP } from 'express-graphql';
import {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt,
    GraphQLID,
    GraphQLList,
    GraphQLNonNull,
    GraphQLInputObjectType,
    GraphQLBoolean,
    GraphQLFieldResolver,
} from 'graphql';
import DataLoader from 'dataloader';

// ============================================================================
// PART 1: DOMAIN MODELS
// ============================================================================

/**
 * User entity.
 */
export interface User {
    id: number;
    name: string;
    email: string;
    role: 'user' | 'admin';
    createdAt: Date;
}

/**
 * Post entity.
 */
export interface Post {
    id: number;
    title: string;
    content: string;
    published: boolean;
    authorId: number;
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
// PART 2: DATABASE LAYER (IN-MEMORY FOR DEMO)
// ============================================================================

/**
 * In-memory database for demo purposes.
 * In production, use a real database (PostgreSQL, MongoDB, etc.)
 */
export class Database {
    private users: User[] = [];
    private posts: Post[] = [];
    private comments: Comment[] = [];
    private userIdCounter = 1;
    private postIdCounter = 1;
    private commentIdCounter = 1;

    constructor() {
        // Seed with sample data
        this.seed();
    }

    private seed() {
        // Create users
        this.users.push({
            id: this.userIdCounter++,
            name: 'Alice Smith',
            email: 'alice@example.com',
            role: 'admin',
            createdAt: new Date('2024-01-01'),
        });

        this.users.push({
            id: this.userIdCounter++,
            name: 'Bob Johnson',
            email: 'bob@example.com',
            role: 'user',
            createdAt: new Date('2024-01-02'),
        });

        // Create posts
        this.posts.push({
            id: this.postIdCounter++,
            title: 'Getting Started with TypeScript',
            content: 'TypeScript is a typed superset of JavaScript...',
            published: true,
            authorId: 1,
            createdAt: new Date('2024-01-03'),
            updatedAt: new Date('2024-01-03'),
        });

        this.posts.push({
            id: this.postIdCounter++,
            title: 'GraphQL Best Practices',
            content: 'GraphQL provides a powerful way to build APIs...',
            published: true,
            authorId: 2,
            createdAt: new Date('2024-01-04'),
            updatedAt: new Date('2024-01-04'),
        });

        // Create comments
        this.comments.push({
            id: this.commentIdCounter++,
            content: 'Great article!',
            postId: 1,
            authorId: 2,
            createdAt: new Date('2024-01-05'),
        });
    }

    // User methods
    findUserById(id: number): User | undefined {
        return this.users.find((u) => u.id === id);
    }

    findUsersByIds(ids: number[]): User[] {
        return ids.map((id) => this.users.find((u) => u.id === id)!).filter(Boolean);
    }

    findAllUsers(): User[] {
        return this.users;
    }

    createUser(input: Omit<User, 'id' | 'createdAt'>): User {
        const user: User = {
            ...input,
            id: this.userIdCounter++,
            createdAt: new Date(),
        };
        this.users.push(user);
        return user;
    }

    // Post methods
    findPostById(id: number): Post | undefined {
        return this.posts.find((p) => p.id === id);
    }

    findPostsByIds(ids: number[]): Post[] {
        return ids.map((id) => this.posts.find((p) => p.id === id)!).filter(Boolean);
    }

    findAllPosts(filters?: { published?: boolean; authorId?: number }): Post[] {
        let posts = this.posts;

        if (filters?.published !== undefined) {
            posts = posts.filter((p) => p.published === filters.published);
        }

        if (filters?.authorId !== undefined) {
            posts = posts.filter((p) => p.authorId === filters.authorId);
        }

        return posts;
    }

    findPostsByAuthorId(authorId: number): Post[] {
        return this.posts.filter((p) => p.authorId === authorId);
    }

    createPost(input: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Post {
        const post: Post = {
            ...input,
            id: this.postIdCounter++,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.posts.push(post);
        return post;
    }

    updatePost(
        id: number,
        input: Partial<Omit<Post, 'id' | 'createdAt' | 'updatedAt'>>
    ): Post | undefined {
        const post = this.findPostById(id);
        if (!post) return undefined;

        Object.assign(post, input, { updatedAt: new Date() });
        return post;
    }

    deletePost(id: number): boolean {
        const index = this.posts.findIndex((p) => p.id === id);
        if (index === -1) return false;

        this.posts.splice(index, 1);
        return true;
    }

    // Comment methods
    findCommentById(id: number): Comment | undefined {
        return this.comments.find((c) => c.id === id);
    }

    findCommentsByPostId(postId: number): Comment[] {
        return this.comments.filter((c) => c.postId === postId);
    }

    findCommentsByPostIds(postIds: number[]): Map<number, Comment[]> {
        const map = new Map<number, Comment[]>();

        for (const postId of postIds) {
            map.set(postId, this.findCommentsByPostId(postId));
        }

        return map;
    }

    createComment(input: Omit<Comment, 'id' | 'createdAt'>): Comment {
        const comment: Comment = {
            ...input,
            id: this.commentIdCounter++,
            createdAt: new Date(),
        };
        this.comments.push(comment);
        return comment;
    }
}

// ============================================================================
// PART 3: CONTEXT AND DATALOADERS
// ============================================================================

/**
 * GraphQL context with typed properties.
 * Context is passed to every resolver.
 */
export interface GraphQLContext {
    db: Database;
    dataloaders: {
        userLoader: DataLoader<number, User>;
        postLoader: DataLoader<number, Post>;
        commentsByPostLoader: DataLoader<number, Comment[]>;
    };
    currentUser?: User;
}

/**
 * Create context for each request.
 * DataLoaders batch and cache database queries to solve N+1 problem.
 */
export function createContext(db: Database): GraphQLContext {
    return {
        db,
        dataloaders: {
            // User loader - batch load users by IDs
            userLoader: new DataLoader<number, User>(async (ids) => {
                const users = db.findUsersByIds([...ids]);
                const userMap = new Map(users.map((u) => [u.id, u]));
                return ids.map((id) => userMap.get(id)!);
            }),

            // Post loader - batch load posts by IDs
            postLoader: new DataLoader<number, Post>(async (ids) => {
                const posts = db.findPostsByIds([...ids]);
                const postMap = new Map(posts.map((p) => [p.id, p]));
                return ids.map((id) => postMap.get(id)!);
            }),

            // Comments by post loader - batch load comments for posts
            commentsByPostLoader: new DataLoader<number, Comment[]>(async (postIds) => {
                const map = db.findCommentsByPostIds([...postIds]);
                return postIds.map((id) => map.get(id) || []);
            }),
        },
    };
}

// ============================================================================
// PART 4: GRAPHQL TYPE DEFINITIONS
// ============================================================================

/**
 * User GraphQL type.
 */
const UserType: GraphQLObjectType = new GraphQLObjectType({
    name: 'User',
    description: 'A user in the system',
    fields: () => ({
        id: {
            type: new GraphQLNonNull(GraphQLID),
            description: 'Unique identifier',
        },
        name: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'User name',
        },
        email: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Email address',
        },
        role: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'User role (user or admin)',
        },
        createdAt: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Account creation date',
            resolve: (parent: User) => parent.createdAt.toISOString(),
        },
        posts: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
            description: 'Posts authored by this user',
            resolve: async (parent: User, args, context: GraphQLContext) => {
                return context.db.findPostsByAuthorId(parent.id);
            },
        },
    }),
});

/**
 * Post GraphQL type.
 */
const PostType: GraphQLObjectType = new GraphQLObjectType({
    name: 'Post',
    description: 'A blog post',
    fields: () => ({
        id: {
            type: new GraphQLNonNull(GraphQLID),
            description: 'Unique identifier',
        },
        title: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Post title',
        },
        content: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Post content',
        },
        published: {
            type: new GraphQLNonNull(GraphQLBoolean),
            description: 'Whether the post is published',
        },
        createdAt: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Creation date',
            resolve: (parent: Post) => parent.createdAt.toISOString(),
        },
        updatedAt: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Last update date',
            resolve: (parent: Post) => parent.updatedAt.toISOString(),
        },
        author: {
            type: new GraphQLNonNull(UserType),
            description: 'Post author',
            resolve: async (parent: Post, args, context: GraphQLContext) => {
                // Use DataLoader to batch requests
                return context.dataloaders.userLoader.load(parent.authorId);
            },
        },
        comments: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(CommentType))),
            description: 'Comments on this post',
            resolve: async (parent: Post, args, context: GraphQLContext) => {
                // Use DataLoader to batch requests
                return context.dataloaders.commentsByPostLoader.load(parent.id);
            },
        },
    }),
});

/**
 * Comment GraphQL type.
 */
const CommentType: GraphQLObjectType = new GraphQLObjectType({
    name: 'Comment',
    description: 'A comment on a post',
    fields: () => ({
        id: {
            type: new GraphQLNonNull(GraphQLID),
            description: 'Unique identifier',
        },
        content: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Comment content',
        },
        createdAt: {
            type: new GraphQLNonNull(GraphQLString),
            description: 'Creation date',
            resolve: (parent: Comment) => parent.createdAt.toISOString(),
        },
        post: {
            type: new GraphQLNonNull(PostType),
            description: 'Post this comment belongs to',
            resolve: async (parent: Comment, args, context: GraphQLContext) => {
                return context.dataloaders.postLoader.load(parent.postId);
            },
        },
        author: {
            type: new GraphQLNonNull(UserType),
            description: 'Comment author',
            resolve: async (parent: Comment, args, context: GraphQLContext) => {
                return context.dataloaders.userLoader.load(parent.authorId);
            },
        },
    }),
});

// ============================================================================
// PART 5: INPUT TYPES
// ============================================================================

/**
 * Input type for creating a user.
 */
const CreateUserInput = new GraphQLInputObjectType({
    name: 'CreateUserInput',
    fields: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        email: { type: new GraphQLNonNull(GraphQLString) },
        role: { type: GraphQLString },
    },
});

/**
 * Input type for creating a post.
 */
const CreatePostInput = new GraphQLInputObjectType({
    name: 'CreatePostInput',
    fields: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        content: { type: new GraphQLNonNull(GraphQLString) },
        published: { type: GraphQLBoolean },
        authorId: { type: new GraphQLNonNull(GraphQLInt) },
    },
});

/**
 * Input type for updating a post.
 */
const UpdatePostInput = new GraphQLInputObjectType({
    name: 'UpdatePostInput',
    fields: {
        title: { type: GraphQLString },
        content: { type: GraphQLString },
        published: { type: GraphQLBoolean },
    },
});

/**
 * Input type for creating a comment.
 */
const CreateCommentInput = new GraphQLInputObjectType({
    name: 'CreateCommentInput',
    fields: {
        content: { type: new GraphQLNonNull(GraphQLString) },
        postId: { type: new GraphQLNonNull(GraphQLInt) },
        authorId: { type: new GraphQLNonNull(GraphQLInt) },
    },
});

// ============================================================================
// PART 6: QUERY ROOT TYPE
// ============================================================================

/**
 * Root Query type.
 * Defines all read operations.
 */
const QueryType = new GraphQLObjectType({
    name: 'Query',
    description: 'Root query type',
    fields: {
        // Get user by ID
        user: {
            type: UserType,
            description: 'Get a user by ID',
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.findUserById(parseInt(args.id));
            },
        },

        // Get all users
        users: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
            description: 'Get all users',
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.findAllUsers();
            },
        },

        // Get post by ID
        post: {
            type: PostType,
            description: 'Get a post by ID',
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.findPostById(parseInt(args.id));
            },
        },

        // Get all posts
        posts: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
            description: 'Get all posts',
            args: {
                published: { type: GraphQLBoolean },
                authorId: { type: GraphQLInt },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.findAllPosts({
                    published: args.published,
                    authorId: args.authorId,
                });
            },
        },

        // Get comment by ID
        comment: {
            type: CommentType,
            description: 'Get a comment by ID',
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.findCommentById(parseInt(args.id));
            },
        },
    },
});

// ============================================================================
// PART 7: MUTATION ROOT TYPE
// ============================================================================

/**
 * Root Mutation type.
 * Defines all write operations.
 */
const MutationType = new GraphQLObjectType({
    name: 'Mutation',
    description: 'Root mutation type',
    fields: {
        // Create user
        createUser: {
            type: new GraphQLNonNull(UserType),
            description: 'Create a new user',
            args: {
                input: { type: new GraphQLNonNull(CreateUserInput) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.createUser({
                    name: args.input.name,
                    email: args.input.email,
                    role: args.input.role || 'user',
                });
            },
        },

        // Create post
        createPost: {
            type: new GraphQLNonNull(PostType),
            description: 'Create a new post',
            args: {
                input: { type: new GraphQLNonNull(CreatePostInput) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.createPost({
                    title: args.input.title,
                    content: args.input.content,
                    published: args.input.published ?? false,
                    authorId: args.input.authorId,
                });
            },
        },

        // Update post
        updatePost: {
            type: PostType,
            description: 'Update an existing post',
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
                input: { type: new GraphQLNonNull(UpdatePostInput) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.updatePost(parseInt(args.id), args.input);
            },
        },

        // Delete post
        deletePost: {
            type: new GraphQLNonNull(GraphQLBoolean),
            description: 'Delete a post',
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.deletePost(parseInt(args.id));
            },
        },

        // Create comment
        createComment: {
            type: new GraphQLNonNull(CommentType),
            description: 'Create a new comment',
            args: {
                input: { type: new GraphQLNonNull(CreateCommentInput) },
            },
            resolve: async (parent, args, context: GraphQLContext) => {
                return context.db.createComment({
                    content: args.input.content,
                    postId: args.input.postId,
                    authorId: args.input.authorId,
                });
            },
        },
    },
});

// ============================================================================
// PART 8: SCHEMA
// ============================================================================

/**
 * GraphQL schema combining Query and Mutation types.
 */
export const schema = new GraphQLSchema({
    query: QueryType,
    mutation: MutationType,
    description: 'Blog platform GraphQL API',
});

// ============================================================================
// PART 9: EXPRESS APP
// ============================================================================

/**
 * Create Express app with GraphQL endpoint.
 */
export function createApp(): express.Application {
    const app = express();
    const db = new Database();

    app.use(express.json());

    // GraphQL endpoint
    app.use(
        '/graphql',
        graphqlHTTP((request: Request, response: Response) => ({
            schema,
            context: createContext(db),
            graphiql: true, // Enable GraphiQL IDE
            pretty: true,
        }))
    );

    // Health check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok' });
    });

    return app;
}

// ============================================================================
// EXPORTS FOR TESTING
// ============================================================================

export {
    UserType,
    PostType,
    CommentType,
    CreateUserInput,
    CreatePostInput,
    UpdatePostInput,
    CreateCommentInput,
};
