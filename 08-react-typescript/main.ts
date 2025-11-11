/**
 * ============================================================================
 * INTERACTIVE DEMO: PROJECT 08 - REACT + TYPESCRIPT
 * ============================================================================
 *
 * NOTE: React components cannot be run directly with ts-node since they
 * require a browser environment and build tooling (Webpack, Vite, etc.)
 *
 * This file provides:
 * 1. Setup instructions for a React + TypeScript project
 * 2. Conceptual examples of type safety benefits
 * 3. Performance comparisons
 * 4. Best practices
 *
 * TO RUN REACT + TYPESCRIPT:
 * See setup instructions below!
 *
 * ============================================================================
 */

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

function printCode(code: string, language: string = 'typescript') {
    console.log(`\`\`\`${language}`);
    console.log(code);
    console.log('```\n');
}

// ============================================================================
// MAIN DEMO
// ============================================================================

function main() {
    console.log('\n⚛️  React + TypeScript - Interactive Demo\n');

    printSection('SETUP: CREATING A REACT + TYPESCRIPT PROJECT');

    console.log('There are several ways to create a React + TypeScript project:\n');

    printSubsection('Option 1: Create React App (CRA)');
    console.log('The traditional way, now in maintenance mode:\n');
    printCode('npx create-react-app my-app --template typescript\ncd my-app\nnpm start', 'bash');

    printSubsection('Option 2: Vite (Recommended)');
    console.log('Modern, fast build tool:\n');
    printCode('npm create vite@latest my-app -- --template react-ts\ncd my-app\nnpm install\nnpm run dev', 'bash');

    printSubsection('Option 3: Next.js');
    console.log('For full-stack React applications:\n');
    printCode('npx create-next-app@latest my-app --typescript\ncd my-app\nnpm run dev', 'bash');

    printSubsection('Option 4: Manual Setup');
    console.log('For complete control:\n');
    printCode(
        'mkdir my-app && cd my-app\nnpm init -y\nnpm install react react-dom\nnpm install -D typescript @types/react @types/react-dom\nnpm install -D vite @vitejs/plugin-react\n\n# Create tsconfig.json, vite.config.ts, and src/main.tsx',
        'bash'
    );

    printSection('PROJECT STRUCTURE');

    console.log('Typical React + TypeScript project structure:\n');
    printCode(
        `my-app/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useLocalStorage.ts
│   │   └── ...
│   ├── contexts/            # React contexts
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── ...
│   ├── types/               # Type definitions
│   │   ├── index.ts
│   │   └── api.ts
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── vite-env.d.ts        # Vite type declarations
├── public/                  # Static assets
├── package.json
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
└── index.html`,
        'text'
    );

    printSection('TYPE SAFETY IN REACT');

    console.log('React + TypeScript provides compile-time safety for:\n');
    console.log('1. Component Props');
    console.log('2. State Management');
    console.log('3. Event Handlers');
    console.log('4. Context API');
    console.log('5. Refs');
    console.log('6. Custom Hooks\n');

    printSubsection('Example 1: Type-Safe Props');
    console.log('TypeScript prevents prop mismatches:\n');
    printCode(
        `interface ButtonProps {
    variant: 'primary' | 'secondary' | 'danger';
    onClick: () => void;
    children: ReactNode;
}

function Button({ variant, onClick, children }: ButtonProps) {
    return (
        <button className={\`btn-\${variant}\`} onClick={onClick}>
            {children}
        </button>
    );
}

// ✅ Valid usage:
<Button variant="primary" onClick={() => console.log('Clicked')}>
    Click me
</Button>

// ❌ Invalid usage (compile error):
<Button variant="invalid" onClick={() => {}}>  // Error: "invalid" not assignable
    Click me
</Button>

<Button variant="primary">  // Error: missing onClick prop
    Click me
</Button>`
    );

    printSubsection('Example 2: Type-Safe State');
    console.log('useState with TypeScript:\n');
    printCode(
        `// TypeScript infers type from initial value
const [count, setCount] = useState(0);  // Type: number
setCount(42);    // ✅ Valid
setCount("42");  // ❌ Error: Type 'string' not assignable to 'number'

// Explicit type when initial value is null/undefined
const [user, setUser] = useState<User | null>(null);
setUser({ id: 1, name: "Alice" });  // ✅ Valid
setUser({ invalid: true });         // ❌ Error: Type mismatch

// Union types for state machines
const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
setStatus('loading');   // ✅ Valid
setStatus('pending');   // ❌ Error: "pending" not assignable`
    );

    printSubsection('Example 3: Type-Safe Event Handlers');
    console.log('Proper event typing prevents runtime errors:\n');
    printCode(
        `import { ChangeEvent, MouseEvent, FormEvent } from 'react';

// Input change handler
const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);  // TypeScript knows about .value
};

// Mouse click handler
const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    console.log(e.clientX, e.clientY);  // TypeScript knows about mouse properties
};

// Form submit handler
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();  // TypeScript knows this method exists
    // Form handling...
};`
    );

    printSection('GENERIC COMPONENTS');

    console.log('TypeScript generics enable truly reusable components:\n');

    printSubsection('Generic List Component');
    printCode(
        `interface ListProps<T> {
    items: T[];
    renderItem: (item: T) => ReactNode;
    onSelect?: (item: T) => void;
}

function List<T extends { id: string | number }>({
    items,
    renderItem,
    onSelect
}: ListProps<T>) {
    return (
        <ul>
            {items.map(item => (
                <li key={item.id} onClick={() => onSelect?.(item)}>
                    {renderItem(item)}
                </li>
            ))}
        </ul>
    );
}

// Usage with full type inference:
interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

const todos: Todo[] = [/* ... */];

<List
    items={todos}
    renderItem={(todo) => <span>{todo.title}</span>}  // todo is typed as Todo!
    onSelect={(todo) => console.log(todo.title)}      // todo is typed as Todo!
/>`
    );

    printSection('CUSTOM HOOKS');

    console.log('Type-safe custom hooks improve reusability:\n');

    printSubsection('useLocalStorage Hook');
    printCode(
        `function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    });

    const setValue = (value: T | ((prev: T) => T)) => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
    };

    return [storedValue, setValue];
}

// Usage with type inference:
const [user, setUser] = useLocalStorage<User>('user', null);
// user: User | null
// setUser: (value: User | null | ((prev: User | null) => User | null)) => void`
    );

    printSection('CONTEXT API WITH TYPESCRIPT');

    console.log('Type-safe context prevents runtime errors:\n');
    printCode(
        `interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;  // TypeScript knows this is AuthContextType
}

// Usage:
function Profile() {
    const { user, logout } = useAuth();  // Fully typed!
    return <div>{user?.name}</div>;
}`
    );

    printSection('PERFORMANCE CHARACTERISTICS');

    console.log('React + TypeScript Performance:\n');

    printSubsection('Compile Time');
    console.log('TypeScript Compilation:');
    console.log('  • Small project (<100 components): ~2-5 seconds');
    console.log('  • Medium project (100-500 components): ~10-30 seconds');
    console.log('  • Large project (500+ components): ~30-120 seconds');
    console.log('  • Incremental builds: ~1-5 seconds\n');

    console.log('Optimization: Use incremental compilation (--incremental flag)');
    console.log('Optimization: Use project references for monorepos\n');

    printSubsection('Runtime Performance');
    console.log('TypeScript Runtime Cost:');
    console.log('  • Type annotations: ZERO (erased during compilation)');
    console.log('  • Generated JavaScript: Identical to hand-written React');
    console.log('  • Bundle size: Same as vanilla React');
    console.log('  • Component render time: No difference\n');

    console.log('KEY INSIGHT: TypeScript adds ZERO runtime overhead!');
    console.log('            All type checking happens at compile time.\n');

    printSubsection('Development Experience');
    console.log('Developer Productivity Impact:');
    console.log('  • Initial learning: 1-2 weeks for React + TypeScript basics');
    console.log('  • Writing code: +15-25% time (more typing for types)');
    console.log('  • Debugging: -30-50% time (catch bugs at compile time)');
    console.log('  • Refactoring: -70-90% time (compiler guides changes)');
    console.log('  • Code review: -20-40% time (less logic bugs)');
    console.log('  • Net effect: +40-60% productivity for medium/large projects\n');

    printSection('COMPARISON WITH OTHER FRAMEWORKS');

    printSubsection('React + TypeScript');
    console.log('✅ Mature ecosystem (millions of components)');
    console.log('✅ Excellent TypeScript support');
    console.log('✅ Gradual adoption (can mix JS and TS)');
    console.log('✅ Strong typing for props, state, events');
    console.log('⚠️  Requires build tooling (Webpack, Vite)');
    console.log('⚠️  Larger bundle size than alternatives\n');

    printSubsection('Vue 3 + TypeScript');
    console.log('✅ Built-in TypeScript support');
    console.log('✅ Composition API works great with TS');
    console.log('✅ Smaller learning curve');
    console.log('⚠️  Less mature TypeScript integration than React');
    console.log('⚠️  Smaller ecosystem\n');

    printSubsection('Angular + TypeScript');
    console.log('✅ TypeScript by default');
    console.log('✅ Full enterprise framework');
    console.log('✅ Built-in DI, routing, forms');
    console.log('⚠️  Steep learning curve');
    console.log('⚠️  More opinionated (less flexible)\n');

    printSubsection('Svelte + TypeScript');
    console.log('✅ Compiles to minimal JavaScript');
    console.log('✅ No virtual DOM overhead');
    console.log('✅ Great developer experience');
    console.log('⚠️  Smaller ecosystem');
    console.log('⚠️  Less mature TypeScript support\n');

    printSubsection('Solid + TypeScript');
    console.log('✅ Best performance (fine-grained reactivity)');
    console.log('✅ React-like API');
    console.log('✅ Great TypeScript support');
    console.log('⚠️  Young framework (smaller community)');
    console.log('⚠️  Less mature ecosystem\n');

    console.log('Verdict: React + TypeScript wins for:');
    console.log('  • Large enterprise applications');
    console.log('  • Teams with diverse skill levels');
    console.log('  • Projects requiring mature ecosystem');
    console.log('  • Long-term maintenance');

    printSection('BEST PRACTICES');

    console.log('1. Use interfaces for component props');
    console.log('   Interfaces are more semantic and can be extended\n');

    console.log('2. Provide explicit types for useState when needed');
    console.log('   const [user, setUser] = useState<User | null>(null);\n');

    console.log('3. Use proper event types');
    console.log('   ChangeEvent, MouseEvent, FormEvent, etc.\n');

    console.log('4. Return tuples with "as const" from hooks');
    console.log('   return [value, setValue] as const;\n');

    console.log('5. Use generics for reusable components');
    console.log('   function List<T>({ items }: ListProps<T>) { ... }\n');

    console.log('6. Create custom hooks for shared logic');
    console.log('   Extract stateful logic into reusable hooks\n');

    console.log('7. Use React.memo for performance');
    console.log('   const MemoizedComponent = React.memo(MyComponent);\n');

    console.log('8. Leverage TypeScript strict mode');
    console.log('   Enable "strict": true in tsconfig.json\n');

    console.log('9. Use discriminated unions for state machines');
    console.log('   type Status = "idle" | "loading" | "success" | "error";\n');

    console.log('10. Test your components');
    console.log('    Use @testing-library/react for type-safe testing');

    printSection('COMMON MISTAKES');

    console.log('❌ Not typing useState properly:\n');
    printCode('const [user, setUser] = useState(null);  // Type: null forever!\n✅ Fix:\nconst [user, setUser] = useState<User | null>(null);');

    console.log('❌ Using any for event handlers:\n');
    printCode('const handleChange = (e: any) => { ... }  // Loses type safety\n✅ Fix:\nconst handleChange = (e: ChangeEvent<HTMLInputElement>) => { ... }');

    console.log('❌ Not using React.FC or explicit return types:\n');
    printCode('function Button(props: ButtonProps) { ... }  // Return type inferred\n✅ Better:\nfunction Button(props: ButtonProps): JSX.Element { ... }');

    console.log('❌ Forgetting to check context for undefined:\n');
    printCode('const context = useContext(MyContext);  // Could be undefined\ncontext.doSomething();  // Runtime error!\n✅ Fix:\nif (!context) throw new Error("Must use within provider");');

    printSection('TESTING REACT + TYPESCRIPT');

    console.log('Use @testing-library/react for type-safe tests:\n');
    printCode(
        `import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Button', () => {
    it('should call onClick when clicked', () => {
        const handleClick = jest.fn();

        render(
            <Button variant="primary" onClick={handleClick}>
                Click me
            </Button>
        );

        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
});`
    );

    printSection('NEXT STEPS');

    console.log('1. Create a React + TypeScript project using Vite');
    console.log('2. Build a todo app with all the patterns from solution.ts');
    console.log('3. Add testing with @testing-library/react');
    console.log('4. Deploy to Vercel or Netlify');
    console.log('5. Move to Project 09: Node.js Automation\n');

    printSection('USEFUL RESOURCES');

    console.log('Official Documentation:');
    console.log('  • React: https://react.dev');
    console.log('  • TypeScript: https://www.typescriptlang.org');
    console.log('  • Vite: https://vitejs.dev\n');

    console.log('Type Definitions:');
    console.log('  • @types/react: React type definitions');
    console.log('  • @types/react-dom: ReactDOM type definitions\n');

    console.log('Testing:');
    console.log('  • @testing-library/react: Component testing');
    console.log('  • @testing-library/jest-dom: Custom matchers\n');

    console.log('State Management:');
    console.log('  • Zustand: Lightweight state management');
    console.log('  • Redux Toolkit: Redux with TypeScript');
    console.log('  • Jotai: Atomic state management\n');

    console.log('Happy coding with React + TypeScript! ⚛️ 🚀\n');
}

// ============================================================================
// RUN THE DEMO
// ============================================================================

if (require.main === module) {
    main();
}

export { main };
