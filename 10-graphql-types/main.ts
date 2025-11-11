/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 10 - GRAPHQL + TYPESCRIPT (CAPSTONE)
 * ============================================================================
 *
 * This file provides an interactive demonstration of GraphQL + TypeScript.
 * Run this file to start the GraphQL server and see example queries!
 *
 * RUN THIS DEMO:
 * ```bash
 * cd 10-graphql-types
 * ts-node main.ts
 * ```
 *
 * OR (if ts-node is not installed):
 * ```bash
 * npx ts-node main.ts
 * ```
 *
 * THEN VISIT:
 * http://localhost:4000/graphql
 *
 * ============================================================================
 */

import { createApp } from './solution';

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

function printCode(code: string, language: string = 'graphql') {
    console.log(`\`\`\`${language}`);
    console.log(code.trim());
    console.log('```\n');
}

// ============================================================================
// MAIN DEMO
// ============================================================================

async function demonstrateGraphQL() {
    console.log('\n📊 GraphQL + TypeScript - Interactive Demo\n');
    console.log('🎉 CONGRATULATIONS! This is the CAPSTONE PROJECT!\n');
    console.log('You\'ve reached the final project that brings together');
    console.log('everything you\'ve learned from Projects 01-09!\n');

    printSection('OVERVIEW');

    console.log('This project demonstrates:');
    console.log('  ✅ Type-safe GraphQL schema definition');
    console.log('  ✅ Resolvers with TypeScript');
    console.log('  ✅ Context typing');
    console.log('  ✅ DataLoader for N+1 problem');
    console.log('  ✅ Input validation');
    console.log('  ✅ Error handling');
    console.log('  ✅ Integration with Express\n');

    printSection('GRAPHQL SCHEMA');

    console.log('Our blog platform schema:\n');
    printCode(
        `type User {
  id: ID!
  name: String!
  email: String!
  role: String!
  createdAt: String!
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String!
  published: Boolean!
  createdAt: String!
  updatedAt: String!
  author: User!
  comments: [Comment!]!
}

type Comment {
  id: ID!
  content: String!
  createdAt: String!
  post: Post!
  author: User!
}

type Query {
  user(id: ID!): User
  users: [User!]!
  post(id: ID!): Post
  posts(published: Boolean, authorId: Int): [Post!]!
  comment(id: ID!): Comment
}

type Mutation {
  createUser(input: CreateUserInput!): User!
  createPost(input: CreatePostInput!): Post!
  updatePost(id: ID!, input: UpdatePostInput!): Post
  deletePost(id: ID!): Boolean!
  createComment(input: CreateCommentInput!): Comment!
}`
    );

    printSection('EXAMPLE QUERIES');

    printSubsection('Query 1: Get User with Posts');
    printCode(
        `query GetUserWithPosts {
  user(id: "1") {
    id
    name
    email
    posts {
      id
      title
      published
    }
  }
}`
    );
    console.log('Expected response:');
    printCode(
        `{
  "data": {
    "user": {
      "id": "1",
      "name": "Alice Smith",
      "email": "alice@example.com",
      "posts": [
        {
          "id": "1",
          "title": "Getting Started with TypeScript",
          "published": true
        }
      ]
    }
  }
}`,
        'json'
    );

    printSubsection('Query 2: Get Post with Author and Comments');
    printCode(
        `query GetPostWithDetails {
  post(id: "1") {
    id
    title
    content
    author {
      id
      name
    }
    comments {
      id
      content
      author {
        name
      }
    }
  }
}`
    );

    printSubsection('Query 3: Filter Published Posts');
    printCode(
        `query GetPublishedPosts {
  posts(published: true) {
    id
    title
    author {
      name
    }
  }
}`
    );

    printSubsection('Query 4: Get All Users');
    printCode(
        `query GetAllUsers {
  users {
    id
    name
    email
    role
  }
}`
    );

    printSection('EXAMPLE MUTATIONS');

    printSubsection('Mutation 1: Create User');
    printCode(
        `mutation CreateUser {
  createUser(input: {
    name: "Charlie Brown"
    email: "charlie@example.com"
    role: "user"
  }) {
    id
    name
    email
  }
}`
    );

    printSubsection('Mutation 2: Create Post');
    printCode(
        `mutation CreatePost {
  createPost(input: {
    title: "My New Post"
    content: "This is the content of my new post."
    published: true
    authorId: 1
  }) {
    id
    title
    author {
      name
    }
  }
}`
    );

    printSubsection('Mutation 3: Update Post');
    printCode(
        `mutation UpdatePost {
  updatePost(
    id: "1"
    input: {
      title: "Updated Title"
      published: false
    }
  ) {
    id
    title
    published
    updatedAt
  }
}`
    );

    printSubsection('Mutation 4: Create Comment');
    printCode(
        `mutation AddComment {
  createComment(input: {
    content: "Great article!"
    postId: 1
    authorId: 2
  }) {
    id
    content
    author {
      name
    }
  }
}`
    );

    printSubsection('Mutation 5: Delete Post');
    printCode(
        `mutation DeletePost {
  deletePost(id: "1")
}`
    );

    printSection('TYPE SAFETY EXAMPLES');

    printSubsection('Example 1: Type-Safe Resolvers');
    console.log('GraphQL resolvers are fully typed:\n');
    printCode(
        `// Resolver for Post.author field
{
  author: {
    type: new GraphQLNonNull(UserType),
    resolve: async (
      parent: Post,              // Parent is typed!
      args,
      context: GraphQLContext    // Context is typed!
    ) => {
      // DataLoader automatically typed
      return context.dataloaders.userLoader.load(parent.authorId);
    },
  },
}

// TypeScript ensures:
// ✅ parent.authorId exists (it's on Post type)
// ✅ userLoader.load() returns User
// ✅ context has dataloaders property`,
        'typescript'
    );

    printSubsection('Example 2: Type-Safe Context');
    console.log('GraphQL context is fully typed:\n');
    printCode(
        `interface GraphQLContext {
  db: Database;
  dataloaders: {
    userLoader: DataLoader<number, User>;
    postLoader: DataLoader<number, Post>;
  };
  currentUser?: User;
}

// In resolvers:
resolve: async (parent, args, context: GraphQLContext) => {
  // TypeScript knows exact shape of context!
  const user = await context.dataloaders.userLoader.load(1);
  const currentUser = context.currentUser;  // Typed as User | undefined

  // Autocomplete works perfectly!
  context.db.findPostById(1);
  context.dataloaders.postLoader.load(1);
}`,
        'typescript'
    );

    printSubsection('Example 3: DataLoader for N+1 Problem');
    console.log('DataLoader batches and caches database queries:\n');
    printCode(
        `// Without DataLoader (N+1 problem):
query {
  posts {           // 1 query for posts
    author {        // N queries for authors!
      name
    }
  }
}
// Total: 1 + N queries

// With DataLoader:
query {
  posts {           // 1 query for posts
    author {        // 1 batched query for all authors!
      name
    }
  }
}
// Total: 2 queries only!

// DataLoader implementation:
userLoader: new DataLoader<number, User>(async (ids) => {
  // Batched: loads multiple users at once
  const users = db.findUsersByIds([...ids]);
  return ids.map(id => userMap.get(id)!);
});`,
        'typescript'
    );

    printSection('GRAPHQL VS REST');

    printSubsection('REST API');
    console.log('Multiple endpoints, fixed responses:\n');
    printCode(
        `GET /api/users/1
GET /api/users/1/posts
GET /api/posts/1
GET /api/posts/1/comments

// 4 separate requests!
// Over-fetching: Get all fields even if you only need some
// Under-fetching: Need multiple requests for related data`,
        'bash'
    );

    printSubsection('GraphQL API');
    console.log('Single endpoint, flexible queries:\n');
    printCode(
        `POST /graphql

query {
  user(id: "1") {
    name              // Only fields you need!
    posts {
      title
      comments {
        content
      }
    }
  }
}

// 1 request!
// No over-fetching: Get exactly what you ask for
// No under-fetching: Get all related data in one request`
    );

    printSection('PERFORMANCE CHARACTERISTICS');

    console.log('GraphQL + TypeScript Performance:\n');

    printSubsection('Compilation');
    console.log('TypeScript Compilation:');
    console.log('  • Type checking: ~100-500ms for this project');
    console.log('  • Happens once at build time');
    console.log('  • Zero runtime overhead\n');

    printSubsection('Query Execution');
    console.log('GraphQL Query Performance:');
    console.log('  • Simple query (1 level): ~1-5ms');
    console.log('  • Nested query (3 levels): ~5-20ms');
    console.log('  • With DataLoader: ~10-30ms (batched)');
    console.log('  • Without DataLoader: ~100-500ms (N+1 problem)\n');

    printSubsection('Network');
    console.log('Network Performance:');
    console.log('  • REST: Multiple round trips');
    console.log('  • GraphQL: Single round trip');
    console.log('  • Payload size: Only requested fields');
    console.log('  • Caching: Use persisted queries for production\n');

    printSection('COMPARISON WITH OTHER SOLUTIONS');

    printSubsection('GraphQL + TypeScript');
    console.log('✅ End-to-end type safety');
    console.log('✅ Single endpoint, flexible queries');
    console.log('✅ Introspection and documentation');
    console.log('✅ Strong ecosystem (Apollo, Relay)');
    console.log('⚠️  More complex than REST');
    console.log('⚠️  Requires client-side library\n');

    printSubsection('REST + TypeScript');
    console.log('✅ Simple and well-understood');
    console.log('✅ HTTP caching works great');
    console.log('✅ No special client needed');
    console.log('⚠️  Multiple endpoints to maintain');
    console.log('⚠️  Over-fetching / under-fetching');
    console.log('⚠️  Versioning challenges\n');

    printSubsection('tRPC');
    console.log('✅ End-to-end type safety');
    console.log('✅ No code generation needed');
    console.log('✅ RPC-style API');
    console.log('⚠️  TypeScript-only (frontend and backend)');
    console.log('⚠️  Less flexible than GraphQL\n');

    printSubsection('gRPC');
    console.log('✅ High performance (binary protocol)');
    console.log('✅ Strong typing with Protocol Buffers');
    console.log('✅ Streaming support');
    console.log('⚠️  Not browser-native');
    console.log('⚠️  Steeper learning curve\n');

    console.log('Verdict: GraphQL + TypeScript is best for:');
    console.log('  • Complex data requirements');
    console.log('  • Multiple client types (web, mobile, etc.)');
    console.log('  • Rapid frontend development');
    console.log('  • Strong typing requirements');

    printSection('BEST PRACTICES');

    console.log('1. Use DataLoader for batching');
    console.log('   Solve the N+1 problem automatically\n');

    console.log('2. Type your resolvers properly');
    console.log('   Use explicit types for parent, args, context\n');

    console.log('3. Implement proper error handling');
    console.log('   Use custom error classes with codes\n');

    console.log('4. Add query complexity analysis');
    console.log('   Prevent expensive queries from running\n');

    console.log('5. Use pagination for lists');
    console.log('   Implement cursor-based pagination\n');

    console.log('6. Validate inputs');
    console.log('   Use input types and validation libraries\n');

    console.log('7. Add authentication/authorization');
    console.log('   Implement at field level for flexibility\n');

    console.log('8. Enable introspection in dev only');
    console.log('   Disable in production for security\n');

    console.log('9. Use persisted queries in production');
    console.log('   Improve performance and security\n');

    console.log('10. Monitor query performance');
    console.log('    Use Apollo Studio or similar tools');

    printSection('CONGRATULATIONS!');

    console.log('🎉 You\'ve completed all 10 TypeScript projects!\n');
    console.log('You now understand:');
    console.log('  ✅ Type System Fundamentals (Project 01)');
    console.log('  ✅ Advanced Types (Project 02)');
    console.log('  ✅ Generics & Constraints (Project 03)');
    console.log('  ✅ Decorators & Metadata (Project 04)');
    console.log('  ✅ Async Patterns (Project 05)');
    console.log('  ✅ Type Guards & Narrowing (Project 06)');
    console.log('  ✅ Express API (Project 07)');
    console.log('  ✅ React + TypeScript (Project 08)');
    console.log('  ✅ Node.js Automation (Project 09)');
    console.log('  ✅ GraphQL + TypeScript (Project 10)\n');

    console.log('You are now a TypeScript EXPERT! 🚀\n');

    printSection('NEXT STEPS');

    console.log('1. Build a real project combining multiple concepts');
    console.log('2. Contribute to open-source TypeScript projects');
    console.log('3. Explore advanced topics:');
    console.log('   • Conditional types');
    console.log('   • Template literal types');
    console.log('   • Module augmentation');
    console.log('   • Declaration merging');
    console.log('4. Learn GraphQL advanced features:');
    console.log('   • Subscriptions (real-time)');
    console.log('   • Schema stitching');
    console.log('   • Apollo Federation');
    console.log('5. Master production deployment:');
    console.log('   • Docker containers');
    console.log('   • Kubernetes orchestration');
    console.log('   • CI/CD pipelines');
    console.log('   • Monitoring and logging\n');

    printSection('STARTING THE SERVER');

    console.log('The GraphQL server is now starting on http://localhost:4000\n');
    console.log('Visit http://localhost:4000/graphql to use GraphiQL!\n');
    console.log('Try the example queries above in the GraphiQL interface.\n');
    console.log('Press Ctrl+C to stop the server.\n');
}

// ============================================================================
// START THE SERVER
// ============================================================================

async function main() {
    // Show the demo information
    await demonstrateGraphQL();

    // Create and start the Express app
    const app = createApp();
    const PORT = process.env.PORT || 4000;

    const server = app.listen(PORT, () => {
        printSection('SERVER RUNNING');
        console.log(`🚀 GraphQL Server is running!`);
        console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
        console.log(`🎨 GraphiQL IDE: http://localhost:${PORT}/graphql\n`);

        console.log('Example query to try in GraphiQL:');
        printCode(
            `query {
  users {
    id
    name
    posts {
      id
      title
    }
  }
}`
        );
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
            console.log('Thank you for learning TypeScript!');
            console.log('You are now ready to build amazing things! 🎉\n');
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
