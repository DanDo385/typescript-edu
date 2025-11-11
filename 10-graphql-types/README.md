# Project 10: GraphQL + TypeScript 📊 ⭐⭐⭐⭐

> **Achieve end-to-end type safety with GraphQL and TypeScript**

## 🎯 Learning Objectives

- Design GraphQL schemas with Type-GraphQL
- Generate TypeScript types from GraphQL schemas
- Build type-safe resolvers
- Implement type-safe queries and mutations
- Handle fragments and unions
- Apply DataLoader pattern for N+1 problem

## 🤔 Why This Matters

GraphQL + TypeScript = the ultimate type-safe API layer:
- Schema and types stay in sync automatically
- Catch API mismatches at compile time
- Full IDE support for queries
- Refactor safely across frontend and backend

**Real-world impact**: Companies like GitHub, Shopify, and Airbnb use GraphQL with TypeScript to ensure their APIs are bulletproof.

## 🎯 What You'll Build

A blog platform GraphQL API with:
- ✅ Posts, comments, and users
- ✅ Type-safe queries and mutations
- ✅ Pagination and filtering
- ✅ Authentication
- ✅ Auto-generated TypeScript types
- ✅ DataLoader optimization

## 💻 Key Patterns

### Schema-First Approach
```graphql
type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
}

type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
}

type Query {
    user(id: ID!): User
    users(limit: Int, offset: Int): [User!]!
    post(id: ID!): Post
}

type Mutation {
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
}
```

### Type-Safe Resolvers
```typescript
import { Resolver, Query, Mutation, Arg, Ctx } from 'type-graphql';

@Resolver(User)
class UserResolver {
    @Query(() => User, { nullable: true })
    async user(@Arg('id') id: string): Promise<User | null> {
        return await userService.findById(id);
    }

    @Query(() => [User])
    async users(
        @Arg('limit', { defaultValue: 10 }) limit: number,
        @Arg('offset', { defaultValue: 0 }) offset: number
    ): Promise<User[]> {
        return await userService.findAll({ limit, offset });
    }

    @Mutation(() => User)
    async createUser(
        @Arg('input') input: CreateUserInput,
        @Ctx() context: Context
    ): Promise<User> {
        return await userService.create(input);
    }
}
```

### Client-Side Type Generation
```typescript
// Auto-generated from schema
import { gql } from '@apollo/client';

const GET_USER_QUERY = gql`
    query GetUser($id: ID!) {
        user(id: $id) {
            id
            name
            email
            posts {
                id
                title
            }
        }
    }
`;

// Generated types
type GetUserQuery = {
    user: {
        id: string;
        name: string;
        email: string;
        posts: Array<{
            id: string;
            title: string;
        }>;
    };
};

// Type-safe query
const { data } = useQuery<GetUserQuery>(GET_USER_QUERY, {
    variables: { id: '1' }
});

// data.user is fully typed!
```

**Time Estimate**: 8-10 hours
**Difficulty**: ⭐⭐⭐⭐ Expert (requires all previous projects)
**Prerequisites**: Strong understanding of Projects 01-09

## 🎓 This is the Capstone Project

Project 10 brings together everything you've learned:
- Advanced types for resolver types
- Generics for reusable query builders
- Decorators for schema definition
- Async patterns for data fetching
- Type guards for input validation
- Express for HTTP server
- Error handling throughout

**Completing this project means you've mastered TypeScript!** 🎉
