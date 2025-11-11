/**
 * PROJECT 04: DECORATORS & METADATA
 *
 * Demonstrates TypeScript decorators for meta-programming.
 * Note: Requires experimentalDecorators: true in tsconfig.json
 *
 * KEY CONCEPTS:
 * - Class decorators
 * - Method decorators
 * - Property decorators
 * - Decorator factories
 * - Real-world DI container pattern
 */

// ============================================================================
// CLASS DECORATORS
// ============================================================================

/**
 * Simple class decorator that logs registration.
 */
export function Component(constructor: Function) {
    console.log(\`Component \${constructor.name} registered\`);
}

/**
 * Decorator factory with parameters.
 */
export function Injectable(name?: string) {
    return function (constructor: Function) {
        const metadata = { injectable: name || constructor.name };
        (constructor as any).metadata = metadata;
    };
}

// ============================================================================
// METHOD DECORATORS
// ============================================================================

/**
 * Logs method calls with arguments and return values.
 */
export function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(\`Calling \${propertyKey} with:\`, args);
        const result = originalMethod.apply(this, args);
        console.log(\`\${propertyKey} returned:\`, result);
        return result;
    };

    return descriptor;
}

/**
 * Measures execution time of methods.
 */
export function Measure(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        const start = Date.now();
        const result = originalMethod.apply(this, args);
        const end = Date.now();
        console.log(\`\${propertyKey} took \${end - start}ms\`);
        return result;
    };

    return descriptor;
}

/**
 * Caches method results based on arguments.
 */
export function Memoize(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const cache = new Map<string, any>();

    descriptor.value = function (...args: any[]) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            console.log(\`Cache hit for \${propertyKey}\`);
            return cache.get(key);
        }

        const result = originalMethod.apply(this, args);
        cache.set(key, result);
        return result;
    };

    return descriptor;
}

// ============================================================================
// PROPERTY DECORATORS
// ============================================================================

/**
 * Makes a property required (throws if null/undefined).
 */
export function Required(target: any, propertyKey: string) {
    let value: any;

    const getter = function () {
        return value;
    };

    const setter = function (newValue: any) {
        if (newValue === null || newValue === undefined) {
            throw new Error(\`\${propertyKey} is required\`);
        }
        value = newValue;
    };

    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

/**
 * Validates property values.
 */
export function Min(minValue: number) {
    return function (target: any, propertyKey: string) {
        let value: any;

        const setter = function (newValue: any) {
            if (typeof newValue === 'number' && newValue < minValue) {
                throw new Error(\`\${propertyKey} must be >= \${minValue}\`);
            }
            value = newValue;
        };

        Object.defineProperty(target, propertyKey, {
            get: () => value,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

// ============================================================================
// DEPENDENCY INJECTION CONTAINER
// ============================================================================

type Constructor<T = any> = new (...args: any[]) => T;

/**
 * Simple dependency injection container.
 * Demonstrates real-world decorator pattern usage.
 */
export class Container {
    private services: Map<string, Constructor> = new Map();
    private singletons: Map<string, any> = new Map();

    /**
     * Register a service with the container.
     */
    register<T>(token: string, constructor: Constructor<T>): void {
        this.services.set(token, constructor);
    }

    /**
     * Resolve a service (singleton pattern).
     */
    resolve<T>(token: string): T {
        if (this.singletons.has(token)) {
            return this.singletons.get(token);
        }

        const constructor = this.services.get(token);
        if (!constructor) {
            throw new Error(\`No service registered for \${token}\`);
        }

        const instance = new constructor();
        this.singletons.set(token, instance);
        return instance;
    }

    /**
     * Check if service is registered.
     */
    has(token: string): boolean {
        return this.services.has(token);
    }
}

// ============================================================================
// EXAMPLE CLASSES USING DECORATORS
// ============================================================================

@Component
@Injectable('UserService')
export class UserService {
    @Log
    getUser(id: number) {
        return { id, name: \`User \${id}\` };
    }

    @Measure
    calculateTotal(numbers: number[]) {
        return numbers.reduce((sum, n) => sum + n, 0);
    }

    @Memoize
    expensiveCalculation(n: number): number {
        let result = 0;
        for (let i = 0; i < n; i++) {
            result += i;
        }
        return result;
    }
}

export class Product {
    @Required
    name!: string;

    @Required
    @Min(0)
    price!: number;

    description?: string;
}

/**
 * Route decorator (like NestJS pattern).
 */
export function Get(path: string) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const routes = Reflect.getMetadata('routes', target.constructor) || [];
        routes.push({ method: 'GET', path, handler: propertyKey });
        Reflect.defineMetadata('routes', routes, target.constructor);
        return descriptor;
    };
}

@Component
export class ApiController {
    @Get('/users')
    getUsers() {
        return [{ id: 1, name: 'Alice' }];
    }

    @Get('/users/:id')
    getUser() {
        return { id: 1, name: 'Alice' };
    }
}
