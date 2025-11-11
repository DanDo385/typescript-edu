/**
 * ============================================================================
 * TESTS: PROJECT 10 - GRAPHQL + TYPESCRIPT
 * ============================================================================
 *
 * Comprehensive test suite for GraphQL + TypeScript.
 *
 * TESTING STRATEGY:
 * 1. Query tests
 * 2. Mutation tests
 * 3. Resolver tests
 * 4. DataLoader tests
 * 5. Integration tests
 *
 * RUN TESTS:
 * ```bash
 * npm test 10-graphql-types
 * ```
 *
 * RUN WITH COVERAGE:
 * ```bash
 * npm test -- --coverage 10-graphql-types
 * ```
 * ============================================================================
 */

import { graphql } from 'graphql';
import {
    schema,
    Database,
    createContext,
    GraphQLContext,
    User,
    Post,
    Comment,
} from './solution';

// ============================================================================
// TEST HELPERS
// ============================================================================

function createTestContext(): GraphQLContext {
    const db = new Database();
    return createContext(db);
}

async function executeQuery(
    query: string,
    variables?: Record<string, any>,
    context?: GraphQLContext
) {
    return graphql({
        schema,
        source: query,
        variableValues: variables,
        contextValue: context || createTestContext(),
    });
}

// ============================================================================
// PART 1: QUERY TESTS
// ============================================================================

describe('GraphQL Queries', () => {
    describe('user query', () => {
        it('should fetch user by ID', async () => {
            const query = `
                query GetUser($id: ID!) {
                    user(id: $id) {
                        id
                        name
                        email
                        role
                    }
                }
            `;

            const result = await executeQuery(query, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.user).toMatchObject({
                id: '1',
                name: 'Alice Smith',
                email: 'alice@example.com',
                role: 'admin',
            });
        });

        it('should return null for non-existent user', async () => {
            const query = `
                query GetUser($id: ID!) {
                    user(id: $id) {
                        id
                        name
                    }
                }
            `;

            const result = await executeQuery(query, { id: '999' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.user).toBeNull();
        });

        it('should fetch user with posts', async () => {
            const query = `
                query GetUserWithPosts($id: ID!) {
                    user(id: $id) {
                        id
                        name
                        posts {
                            id
                            title
                        }
                    }
                }
            `;

            const result = await executeQuery(query, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.user.posts).toBeInstanceOf(Array);
            expect(result.data?.user.posts.length).toBeGreaterThan(0);
        });
    });

    describe('users query', () => {
        it('should fetch all users', async () => {
            const query = `
                query GetAllUsers {
                    users {
                        id
                        name
                        email
                    }
                }
            `;

            const result = await executeQuery(query);

            expect(result.errors).toBeUndefined();
            expect(result.data?.users).toBeInstanceOf(Array);
            expect(result.data?.users.length).toBeGreaterThan(0);
        });
    });

    describe('post query', () => {
        it('should fetch post by ID', async () => {
            const query = `
                query GetPost($id: ID!) {
                    post(id: $id) {
                        id
                        title
                        content
                        published
                    }
                }
            `;

            const result = await executeQuery(query, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.post).toMatchObject({
                id: '1',
                title: expect.any(String),
                content: expect.any(String),
            });
        });

        it('should fetch post with author', async () => {
            const query = `
                query GetPostWithAuthor($id: ID!) {
                    post(id: $id) {
                        id
                        title
                        author {
                            id
                            name
                        }
                    }
                }
            `;

            const result = await executeQuery(query, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.post.author).toMatchObject({
                id: expect.any(String),
                name: expect.any(String),
            });
        });

        it('should fetch post with comments', async () => {
            const query = `
                query GetPostWithComments($id: ID!) {
                    post(id: $id) {
                        id
                        title
                        comments {
                            id
                            content
                        }
                    }
                }
            `;

            const result = await executeQuery(query, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.post.comments).toBeInstanceOf(Array);
        });
    });

    describe('posts query', () => {
        it('should fetch all posts', async () => {
            const query = `
                query GetAllPosts {
                    posts {
                        id
                        title
                    }
                }
            `;

            const result = await executeQuery(query);

            expect(result.errors).toBeUndefined();
            expect(result.data?.posts).toBeInstanceOf(Array);
        });

        it('should filter posts by published status', async () => {
            const query = `
                query GetPublishedPosts($published: Boolean!) {
                    posts(published: $published) {
                        id
                        title
                        published
                    }
                }
            `;

            const result = await executeQuery(query, { published: true });

            expect(result.errors).toBeUndefined();
            expect(result.data?.posts).toBeInstanceOf(Array);
            result.data?.posts.forEach((post: any) => {
                expect(post.published).toBe(true);
            });
        });

        it('should filter posts by author', async () => {
            const query = `
                query GetPostsByAuthor($authorId: Int!) {
                    posts(authorId: $authorId) {
                        id
                        title
                        author {
                            id
                        }
                    }
                }
            `;

            const result = await executeQuery(query, { authorId: 1 });

            expect(result.errors).toBeUndefined();
            expect(result.data?.posts).toBeInstanceOf(Array);
            result.data?.posts.forEach((post: any) => {
                expect(post.author.id).toBe('1');
            });
        });
    });

    describe('nested queries', () => {
        it('should handle deeply nested queries', async () => {
            const query = `
                query DeepQuery {
                    posts {
                        id
                        title
                        author {
                            id
                            name
                            posts {
                                id
                                title
                            }
                        }
                        comments {
                            id
                            content
                            author {
                                id
                                name
                            }
                        }
                    }
                }
            `;

            const result = await executeQuery(query);

            expect(result.errors).toBeUndefined();
            expect(result.data?.posts).toBeInstanceOf(Array);
        });
    });
});

// ============================================================================
// PART 2: MUTATION TESTS
// ============================================================================

describe('GraphQL Mutations', () => {
    describe('createUser mutation', () => {
        it('should create a new user', async () => {
            const mutation = `
                mutation CreateUser($input: CreateUserInput!) {
                    createUser(input: $input) {
                        id
                        name
                        email
                        role
                    }
                }
            `;

            const variables = {
                input: {
                    name: 'Charlie Brown',
                    email: 'charlie@example.com',
                    role: 'user',
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.createUser).toMatchObject({
                id: expect.any(String),
                name: 'Charlie Brown',
                email: 'charlie@example.com',
                role: 'user',
            });
        });

        it('should use default role when not specified', async () => {
            const mutation = `
                mutation CreateUser($input: CreateUserInput!) {
                    createUser(input: $input) {
                        id
                        role
                    }
                }
            `;

            const variables = {
                input: {
                    name: 'David Lee',
                    email: 'david@example.com',
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.createUser.role).toBe('user');
        });
    });

    describe('createPost mutation', () => {
        it('should create a new post', async () => {
            const mutation = `
                mutation CreatePost($input: CreatePostInput!) {
                    createPost(input: $input) {
                        id
                        title
                        content
                        published
                        author {
                            id
                        }
                    }
                }
            `;

            const variables = {
                input: {
                    title: 'New Post',
                    content: 'This is a new post.',
                    published: true,
                    authorId: 1,
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.createPost).toMatchObject({
                id: expect.any(String),
                title: 'New Post',
                content: 'This is a new post.',
                published: true,
            });
        });
    });

    describe('updatePost mutation', () => {
        it('should update an existing post', async () => {
            const mutation = `
                mutation UpdatePost($id: ID!, $input: UpdatePostInput!) {
                    updatePost(id: $id, input: $input) {
                        id
                        title
                        published
                    }
                }
            `;

            const variables = {
                id: '1',
                input: {
                    title: 'Updated Title',
                    published: false,
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.updatePost).toMatchObject({
                id: '1',
                title: 'Updated Title',
                published: false,
            });
        });

        it('should return null for non-existent post', async () => {
            const mutation = `
                mutation UpdatePost($id: ID!, $input: UpdatePostInput!) {
                    updatePost(id: $id, input: $input) {
                        id
                    }
                }
            `;

            const variables = {
                id: '999',
                input: {
                    title: 'Updated Title',
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.updatePost).toBeNull();
        });
    });

    describe('deletePost mutation', () => {
        it('should delete a post', async () => {
            const mutation = `
                mutation DeletePost($id: ID!) {
                    deletePost(id: $id)
                }
            `;

            const result = await executeQuery(mutation, { id: '1' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.deletePost).toBe(true);

            // Verify post is deleted
            const query = `
                query GetPost($id: ID!) {
                    post(id: $id) {
                        id
                    }
                }
            `;

            const checkResult = await executeQuery(query, { id: '1' });
            expect(checkResult.data?.post).toBeNull();
        });

        it('should return false for non-existent post', async () => {
            const mutation = `
                mutation DeletePost($id: ID!) {
                    deletePost(id: $id)
                }
            `;

            const result = await executeQuery(mutation, { id: '999' });

            expect(result.errors).toBeUndefined();
            expect(result.data?.deletePost).toBe(false);
        });
    });

    describe('createComment mutation', () => {
        it('should create a new comment', async () => {
            const mutation = `
                mutation CreateComment($input: CreateCommentInput!) {
                    createComment(input: $input) {
                        id
                        content
                        post {
                            id
                        }
                        author {
                            id
                        }
                    }
                }
            `;

            const variables = {
                input: {
                    content: 'This is a comment',
                    postId: 1,
                    authorId: 2,
                },
            };

            const result = await executeQuery(mutation, variables);

            expect(result.errors).toBeUndefined();
            expect(result.data?.createComment).toMatchObject({
                id: expect.any(String),
                content: 'This is a comment',
            });
        });
    });
});

// ============================================================================
// PART 3: DATABASE TESTS
// ============================================================================

describe('Database', () => {
    let db: Database;

    beforeEach(() => {
        db = new Database();
    });

    describe('User operations', () => {
        it('should find user by ID', () => {
            const user = db.findUserById(1);
            expect(user).toBeDefined();
            expect(user?.id).toBe(1);
        });

        it('should return undefined for non-existent user', () => {
            const user = db.findUserById(999);
            expect(user).toBeUndefined();
        });

        it('should find all users', () => {
            const users = db.findAllUsers();
            expect(users.length).toBeGreaterThan(0);
        });

        it('should create user', () => {
            const user = db.createUser({
                name: 'Test User',
                email: 'test@example.com',
                role: 'user',
            });

            expect(user.id).toBeDefined();
            expect(user.name).toBe('Test User');
        });
    });

    describe('Post operations', () => {
        it('should find post by ID', () => {
            const post = db.findPostById(1);
            expect(post).toBeDefined();
            expect(post?.id).toBe(1);
        });

        it('should find posts by author', () => {
            const posts = db.findPostsByAuthorId(1);
            expect(posts).toBeInstanceOf(Array);
            posts.forEach((post) => {
                expect(post.authorId).toBe(1);
            });
        });

        it('should filter posts', () => {
            const posts = db.findAllPosts({ published: true });
            posts.forEach((post) => {
                expect(post.published).toBe(true);
            });
        });

        it('should create post', () => {
            const post = db.createPost({
                title: 'Test Post',
                content: 'Test content',
                published: true,
                authorId: 1,
            });

            expect(post.id).toBeDefined();
            expect(post.title).toBe('Test Post');
        });

        it('should update post', () => {
            const updated = db.updatePost(1, { title: 'New Title' });
            expect(updated?.title).toBe('New Title');
        });

        it('should delete post', () => {
            const result = db.deletePost(1);
            expect(result).toBe(true);

            const post = db.findPostById(1);
            expect(post).toBeUndefined();
        });
    });

    describe('Comment operations', () => {
        it('should find comments by post ID', () => {
            const comments = db.findCommentsByPostId(1);
            expect(comments).toBeInstanceOf(Array);
        });

        it('should create comment', () => {
            const comment = db.createComment({
                content: 'Test comment',
                postId: 1,
                authorId: 1,
            });

            expect(comment.id).toBeDefined();
            expect(comment.content).toBe('Test comment');
        });
    });
});

// ============================================================================
// PART 4: DATALOADER TESTS
// ============================================================================

describe('DataLoaders', () => {
    it('should batch load users', async () => {
        const context = createTestContext();

        // Load multiple users
        const [user1, user2] = await Promise.all([
            context.dataloaders.userLoader.load(1),
            context.dataloaders.userLoader.load(2),
        ]);

        expect(user1.id).toBe(1);
        expect(user2.id).toBe(2);
    });

    it('should cache loaded users', async () => {
        const context = createTestContext();

        // Load user twice
        const user1 = await context.dataloaders.userLoader.load(1);
        const user2 = await context.dataloaders.userLoader.load(1);

        // Should return the same object (cached)
        expect(user1).toBe(user2);
    });
});

// ============================================================================
// PART 5: INTEGRATION TESTS
// ============================================================================

describe('Integration Tests', () => {
    it('should complete full workflow', async () => {
        const context = createTestContext();

        // Create user
        const createUserMutation = `
            mutation {
                createUser(input: {
                    name: "Integration Test",
                    email: "integration@example.com"
                }) {
                    id
                    name
                }
            }
        `;

        const userResult = await executeQuery(createUserMutation, {}, context);
        const userId = userResult.data?.createUser.id;

        // Create post
        const createPostMutation = `
            mutation CreatePost($authorId: Int!) {
                createPost(input: {
                    title: "Integration Post",
                    content: "Content",
                    published: true,
                    authorId: $authorId
                }) {
                    id
                    title
                }
            }
        `;

        const postResult = await executeQuery(
            createPostMutation,
            { authorId: parseInt(userId) },
            context
        );
        const postId = postResult.data?.createPost.id;

        // Query post with author
        const query = `
            query GetPost($id: ID!) {
                post(id: $id) {
                    id
                    title
                    author {
                        id
                        name
                    }
                }
            }
        `;

        const result = await executeQuery(query, { id: postId }, context);

        expect(result.errors).toBeUndefined();
        expect(result.data?.post.author.name).toBe('Integration Test');
    });
});

// ============================================================================
// PART 6: ERROR HANDLING TESTS
// ============================================================================

describe('Error Handling', () => {
    it('should handle invalid input', async () => {
        const mutation = `
            mutation {
                createUser(input: {
                    email: "test@example.com"
                }) {
                    id
                }
            }
        `;

        const result = await executeQuery(mutation);

        expect(result.errors).toBeDefined();
        expect(result.errors![0].message).toContain('name');
    });

    it('should handle invalid field selection', async () => {
        const query = `
            query {
                user(id: "1") {
                    id
                    invalidField
                }
            }
        `;

        const result = await executeQuery(query);

        expect(result.errors).toBeDefined();
    });
});
