/**
 * ============================================================================
 * PROJECT 08: REACT + TYPESCRIPT
 * ============================================================================
 *
 * Complete guide to building type-safe React applications with TypeScript.
 * This file demonstrates all key patterns for React + TypeScript.
 *
 * KEY CONCEPTS:
 * - Functional components with TypeScript
 * - Props typing (interfaces vs types)
 * - useState, useEffect, useContext hooks with types
 * - Custom hooks with proper typing
 * - Generic components
 * - Event handlers with proper types
 * - Refs and forwardRef patterns
 * - Children types
 * - Form handling with TypeScript
 *
 * WHY REACT + TYPESCRIPT MATTERS:
 * - Prevents props mismatches at compile time
 * - Safe refactoring of component APIs
 * - Better IDE autocomplete and inline docs
 * - Catches state management bugs early
 * - Self-documenting component interfaces
 *
 * COMPARISON WITH OTHER FRAMEWORKS:
 * - Vue 3 + TypeScript: Similar patterns, different syntax
 * - Angular: Built-in TypeScript, class-based
 * - Svelte + TypeScript: Less boilerplate, simpler
 * - Solid + TypeScript: Better performance, reactive
 *
 * React + TypeScript advantage: Mature ecosystem + flexibility!
 * ============================================================================
 */

import React, {
    useState,
    useEffect,
    useContext,
    useReducer,
    useRef,
    useCallback,
    useMemo,
    createContext,
    forwardRef,
    useImperativeHandle,
    ReactNode,
    ChangeEvent,
    FormEvent,
    MouseEvent,
    KeyboardEvent,
    FocusEvent,
} from 'react';

// ============================================================================
// PART 1: BASIC COMPONENT PATTERNS
// ============================================================================

/**
 * Basic functional component with typed props.
 *
 * PATTERN: Use interface for props (preferred for components)
 * WHY: Interfaces can be extended, merged, and are more semantic
 */
interface ButtonProps {
    variant: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    onClick?: () => void;
    children: ReactNode;
}

export function Button({
    variant,
    size = 'medium',
    disabled = false,
    onClick,
    children,
}: ButtonProps) {
    return (
        <button
            className={`btn btn-${variant} btn-${size}`}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

/**
 * Component with multiple children types.
 *
 * PATTERN: ReactNode is the most permissive children type
 * ALTERNATIVES:
 * - ReactElement: Only React elements
 * - JSX.Element: Only JSX elements
 * - ReactChild: String, number, or element
 * - string: Only strings
 */
interface CardProps {
    title: ReactNode;
    subtitle?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
}

export function Card({ title, subtitle, footer, children }: CardProps) {
    return (
        <div className="card">
            <div className="card-header">
                <h2>{title}</h2>
                {subtitle && <p className="subtitle">{subtitle}</p>}
            </div>
            <div className="card-body">{children}</div>
            {footer && <div className="card-footer">{footer}</div>}
        </div>
    );
}

/**
 * Component with optional props using Partial.
 *
 * PATTERN: Use Partial<T> to make all properties optional
 */
interface UserProfileProps {
    name: string;
    email: string;
    avatar?: string;
    bio?: string;
}

export function UserProfile(props: UserProfileProps) {
    const { name, email, avatar, bio } = props;

    return (
        <div className="user-profile">
            {avatar && <img src={avatar} alt={name} />}
            <h3>{name}</h3>
            <p>{email}</p>
            {bio && <p className="bio">{bio}</p>}
        </div>
    );
}

// Alternative: Make all props optional
export function OptionalUserProfile(props: Partial<UserProfileProps>) {
    const { name = 'Anonymous', email = 'No email', avatar, bio } = props;

    return (
        <div className="user-profile">
            {avatar && <img src={avatar} alt={name} />}
            <h3>{name}</h3>
            <p>{email}</p>
            {bio && <p className="bio">{bio}</p>}
        </div>
    );
}

// ============================================================================
// PART 2: HOOKS WITH TYPESCRIPT
// ============================================================================

/**
 * useState with explicit typing.
 *
 * PATTERN: TypeScript can often infer types, but explicit typing is clearer
 */
export function Counter() {
    // Type is inferred as number
    const [count, setCount] = useState(0);

    // Explicit type annotation (when initial value is null/undefined)
    const [user, setUser] = useState<User | null>(null);

    // Type with union
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(prev => prev - 1)}>Decrement</button>
        </div>
    );
}

/**
 * useEffect with cleanup.
 *
 * PATTERN: useEffect cleanup function is type-safe
 */
export function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        // Setup
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        // Cleanup (return type must be void | (() => void))
        return () => {
            clearInterval(interval);
        };
    }, []); // Empty deps array is type-safe

    return <div>Seconds: {seconds}</div>;
}

/**
 * useReducer with typed state and actions.
 *
 * PATTERN: Use discriminated union for action types
 */
type CounterState = {
    count: number;
    history: number[];
};

type CounterAction =
    | { type: 'INCREMENT' }
    | { type: 'DECREMENT' }
    | { type: 'RESET' }
    | { type: 'SET'; payload: number };

function counterReducer(state: CounterState, action: CounterAction): CounterState {
    switch (action.type) {
        case 'INCREMENT':
            return {
                count: state.count + 1,
                history: [...state.history, state.count + 1],
            };
        case 'DECREMENT':
            return {
                count: state.count - 1,
                history: [...state.history, state.count - 1],
            };
        case 'RESET':
            return {
                count: 0,
                history: [0],
            };
        case 'SET':
            return {
                count: action.payload,
                history: [...state.history, action.payload],
            };
        default:
            // TypeScript ensures exhaustive checking
            const _exhaustive: never = action;
            return state;
    }
}

export function ReducerCounter() {
    const [state, dispatch] = useReducer(counterReducer, {
        count: 0,
        history: [0],
    });

    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>+1</button>
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>-1</button>
            <button onClick={() => dispatch({ type: 'SET', payload: 10 })}>Set to 10</button>
            <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
            <p>History: {state.history.join(', ')}</p>
        </div>
    );
}

// ============================================================================
// PART 3: CONTEXT API WITH TYPESCRIPT
// ============================================================================

/**
 * Typed Context API.
 *
 * PATTERN: Create context with type, provide default value
 */
interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

// Create context with undefined default (requires Provider)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);

    const login = async (email: string, password: string) => {
        // Simulate API call
        const user: User = {
            id: 1,
            name: 'John Doe',
            email,
        };
        setUser(user);
    };

    const logout = () => {
        setUser(null);
    };

    const value: AuthContextType = {
        user,
        login,
        logout,
        isAuthenticated: user !== null,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook for consuming context
export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

// Component using the context
export function LoginButton() {
    const { user, login, logout, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return (
            <div>
                <span>Welcome, {user?.name}!</span>
                <button onClick={logout}>Logout</button>
            </div>
        );
    }

    return (
        <button onClick={() => login('user@example.com', 'password')}>
            Login
        </button>
    );
}

// ============================================================================
// PART 4: GENERIC COMPONENTS
// ============================================================================

/**
 * Generic List component.
 *
 * PATTERN: Use generics to create reusable components
 * CONSTRAINT: T extends { id } ensures items have an id property
 */
interface ListProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => ReactNode;
    onSelect?: (item: T) => void;
    keyExtractor?: (item: T) => string | number;
}

export function List<T extends { id: string | number }>({
    items,
    renderItem,
    onSelect,
    keyExtractor = (item) => item.id,
}: ListProps<T>) {
    return (
        <ul className="list">
            {items.map((item, index) => (
                <li
                    key={keyExtractor(item)}
                    onClick={() => onSelect?.(item)}
                    className="list-item"
                >
                    {renderItem(item, index)}
                </li>
            ))}
        </ul>
    );
}

// Usage example
interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

export function TodoList() {
    const todos: Todo[] = [
        { id: 1, title: 'Learn TypeScript', completed: true },
        { id: 2, title: 'Build React app', completed: false },
        { id: 3, title: 'Deploy to production', completed: false },
    ];

    return (
        <List
            items={todos}
            renderItem={(todo) => (
                <div>
                    <input type="checkbox" checked={todo.completed} readOnly />
                    <span>{todo.title}</span>
                </div>
            )}
            onSelect={(todo) => console.log('Selected:', todo)}
        />
    );
}

/**
 * Generic Table component.
 *
 * PATTERN: Use generics with column configuration
 */
interface Column<T> {
    key: keyof T;
    header: string;
    render?: (value: T[keyof T], item: T) => ReactNode;
}

interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    keyExtractor: (item: T) => string | number;
}

export function Table<T>({ data, columns, keyExtractor }: TableProps<T>) {
    return (
        <table className="table">
            <thead>
                <tr>
                    {columns.map((column) => (
                        <th key={String(column.key)}>{column.header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((item) => (
                    <tr key={keyExtractor(item)}>
                        {columns.map((column) => (
                            <td key={String(column.key)}>
                                {column.render
                                    ? column.render(item[column.key], item)
                                    : String(item[column.key])}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// Usage example
export function UserTable() {
    const users: User[] = [
        { id: 1, name: 'Alice', email: 'alice@example.com' },
        { id: 2, name: 'Bob', email: 'bob@example.com' },
    ];

    return (
        <Table
            data={users}
            keyExtractor={(user) => user.id}
            columns={[
                { key: 'id', header: 'ID' },
                { key: 'name', header: 'Name' },
                {
                    key: 'email',
                    header: 'Email',
                    render: (email) => <a href={`mailto:${email}`}>{email}</a>,
                },
            ]}
        />
    );
}

// ============================================================================
// PART 5: EVENT HANDLERS WITH TYPES
// ============================================================================

/**
 * Form handling with TypeScript.
 *
 * PATTERN: Use specific event types for handlers
 */
interface FormData {
    name: string;
    email: string;
    age: number;
    terms: boolean;
}

export function SignupForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        age: 0,
        terms: false,
    });

    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

    // Change handler for text inputs
    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    // Change handler for select/textarea
    const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Submit handler
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validate
        const newErrors: Partial<Record<keyof FormData, string>> = {};

        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (formData.age < 18) newErrors.age = 'Must be 18 or older';
        if (!formData.terms) newErrors.terms = 'You must accept the terms';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Submit form
        console.log('Form submitted:', formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                />
                {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                />
                {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div>
                <label htmlFor="age">Age</label>
                <input
                    id="age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleInputChange}
                />
                {errors.age && <span className="error">{errors.age}</span>}
            </div>

            <div>
                <label>
                    <input
                        name="terms"
                        type="checkbox"
                        checked={formData.terms}
                        onChange={handleInputChange}
                    />
                    I accept the terms and conditions
                </label>
                {errors.terms && <span className="error">{errors.terms}</span>}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
}

/**
 * Mouse and keyboard event handlers.
 *
 * PATTERN: Use specific event types
 */
export function InteractiveButton() {
    // Mouse events
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        console.log('Clicked at:', e.clientX, e.clientY);
    };

    const handleDoubleClick = (e: MouseEvent<HTMLButtonElement>) => {
        console.log('Double clicked');
    };

    // Keyboard events
    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            console.log('Enter pressed');
        }
    };

    // Focus events
    const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
        console.log('Input focused');
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
        console.log('Input blurred');
    };

    return (
        <div>
            <button onClick={handleClick} onDoubleClick={handleDoubleClick}>
                Click me
            </button>
            <input
                type="text"
                onKeyPress={handleKeyPress}
                onFocus={handleFocus}
                onBlur={handleBlur}
            />
        </div>
    );
}

// ============================================================================
// PART 6: CUSTOM HOOKS
// ============================================================================

/**
 * Custom hook with TypeScript.
 *
 * PATTERN: Return tuple with as const for precise types
 */
export function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
    // Get initial value from localStorage or use default
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return initialValue;
        }
    });

    // Update localStorage when value changes
    const setValue = (value: T | ((prev: T) => T)) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error('Error writing to localStorage:', error);
        }
    };

    return [storedValue, setValue];
}

/**
 * Custom hook for fetching data.
 *
 * PATTERN: Return object with named properties
 */
interface UseFetchResult<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

export function useFetch<T>(url: string): UseFetchResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const json = await response.json();
            setData(json);
        } catch (e) {
            setError(e as Error);
        } finally {
            setLoading(false);
        }
    }, [url]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
}

/**
 * Custom hook for debouncing.
 *
 * PATTERN: Generic hook with type parameter
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}

// ============================================================================
// PART 7: REFS AND FORWARD REF
// ============================================================================

/**
 * Using useRef with TypeScript.
 *
 * PATTERN: Provide type parameter to useRef
 */
export function FocusInput() {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        // TypeScript knows inputRef.current might be null
        inputRef.current?.focus();
    };

    return (
        <div>
            <input ref={inputRef} type="text" />
            <button onClick={handleFocus}>Focus Input</button>
        </div>
    );
}

/**
 * forwardRef with TypeScript.
 *
 * PATTERN: Specify both props and ref types
 */
interface FancyInputProps {
    label: string;
    placeholder?: string;
}

export const FancyInput = forwardRef<HTMLInputElement, FancyInputProps>(
    ({ label, placeholder }, ref) => {
        return (
            <div className="fancy-input">
                <label>{label}</label>
                <input ref={ref} placeholder={placeholder} />
            </div>
        );
    }
);

FancyInput.displayName = 'FancyInput';

/**
 * useImperativeHandle with TypeScript.
 *
 * PATTERN: Define handle interface, use with forwardRef
 */
interface CounterHandle {
    increment: () => void;
    decrement: () => void;
    reset: () => void;
}

interface CounterRefProps {
    initialCount?: number;
}

export const CounterRef = forwardRef<CounterHandle, CounterRefProps>(
    ({ initialCount = 0 }, ref) => {
        const [count, setCount] = useState(initialCount);

        useImperativeHandle(ref, () => ({
            increment: () => setCount((c) => c + 1),
            decrement: () => setCount((c) => c - 1),
            reset: () => setCount(initialCount),
        }));

        return <div>Count: {count}</div>;
    }
);

CounterRef.displayName = 'CounterRef';

// Usage example
export function CounterRefParent() {
    const counterRef = useRef<CounterHandle>(null);

    return (
        <div>
            <CounterRef ref={counterRef} initialCount={10} />
            <button onClick={() => counterRef.current?.increment()}>Increment</button>
            <button onClick={() => counterRef.current?.decrement()}>Decrement</button>
            <button onClick={() => counterRef.current?.reset()}>Reset</button>
        </div>
    );
}

// ============================================================================
// PART 8: ADVANCED PATTERNS
// ============================================================================

/**
 * Render Props pattern with TypeScript.
 *
 * PATTERN: Use function as children prop
 */
interface MousePosition {
    x: number;
    y: number;
}

interface MouseTrackerProps {
    children: (position: MousePosition) => ReactNode;
}

export function MouseTracker({ children }: MouseTrackerProps) {
    const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: globalThis.MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return <>{children(position)}</>;
}

// Usage
export function MouseTrackerDemo() {
    return (
        <MouseTracker>
            {({ x, y }) => (
                <div>
                    Mouse position: {x}, {y}
                </div>
            )}
        </MouseTracker>
    );
}

/**
 * Compound Components pattern.
 *
 * PATTERN: Related components that work together
 */
interface TabsContextType {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

interface TabsProps {
    defaultTab: string;
    children: ReactNode;
}

export function Tabs({ defaultTab, children }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab);

    const value: TabsContextType = {
        activeTab,
        setActiveTab,
    };

    return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}

interface TabListProps {
    children: ReactNode;
}

Tabs.List = function TabList({ children }: TabListProps) {
    return <div className="tab-list">{children}</div>;
};

interface TabProps {
    value: string;
    children: ReactNode;
}

Tabs.Tab = function Tab({ value, children }: TabProps) {
    const context = useContext(TabsContext);
    if (!context) throw new Error('Tab must be used within Tabs');

    const { activeTab, setActiveTab } = context;
    const isActive = activeTab === value;

    return (
        <button
            className={`tab ${isActive ? 'active' : ''}`}
            onClick={() => setActiveTab(value)}
        >
            {children}
        </button>
    );
};

interface TabPanelProps {
    value: string;
    children: ReactNode;
}

Tabs.Panel = function TabPanel({ value, children }: TabPanelProps) {
    const context = useContext(TabsContext);
    if (!context) throw new Error('TabPanel must be used within Tabs');

    const { activeTab } = context;

    if (activeTab !== value) return null;

    return <div className="tab-panel">{children}</div>;
};

// Usage
export function TabsDemo() {
    return (
        <Tabs defaultTab="profile">
            <Tabs.List>
                <Tabs.Tab value="profile">Profile</Tabs.Tab>
                <Tabs.Tab value="settings">Settings</Tabs.Tab>
                <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="profile">Profile content</Tabs.Panel>
            <Tabs.Panel value="settings">Settings content</Tabs.Panel>
            <Tabs.Panel value="notifications">Notifications content</Tabs.Panel>
        </Tabs>
    );
}
