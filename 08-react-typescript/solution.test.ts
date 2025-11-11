/**
 * ============================================================================
 * TESTS: PROJECT 08 - REACT + TYPESCRIPT
 * ============================================================================
 *
 * Comprehensive test suite for React + TypeScript patterns.
 *
 * TESTING STRATEGY:
 * 1. Component rendering tests
 * 2. Props validation tests
 * 3. Hook tests
 * 4. Event handler tests
 * 5. Context tests
 * 6. Custom hooks tests
 *
 * RUN TESTS:
 * ```bash
 * npm test 08-react-typescript
 * ```
 *
 * RUN WITH COVERAGE:
 * ```bash
 * npm test -- --coverage 08-react-typescript
 * ```
 *
 * NOTE: These tests use @testing-library/react
 * Install with: npm install --save-dev @testing-library/react @testing-library/jest-dom
 * ============================================================================
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderHook, act } from '@testing-library/react-hooks';

import {
    Button,
    Card,
    UserProfile,
    Counter,
    ReducerCounter,
    AuthProvider,
    useAuth,
    LoginButton,
    List,
    Table,
    SignupForm,
    useLocalStorage,
    useFetch,
    useDebounce,
    FocusInput,
    FancyInput,
    CounterRef,
    MouseTracker,
    Tabs,
} from './solution';

// ============================================================================
// PART 1: BASIC COMPONENT TESTS
// ============================================================================

describe('Button', () => {
    it('should render with correct variant', () => {
        render(<Button variant="primary">Click me</Button>);
        const button = screen.getByRole('button', { name: /click me/i });
        expect(button).toBeInTheDocument();
        expect(button).toHaveClass('btn-primary');
    });

    it('should render different sizes', () => {
        const { rerender } = render(<Button variant="primary" size="small">Small</Button>);
        expect(screen.getByRole('button')).toHaveClass('btn-small');

        rerender(<Button variant="primary" size="large">Large</Button>);
        expect(screen.getByRole('button')).toHaveClass('btn-large');
    });

    it('should handle click events', () => {
        const handleClick = jest.fn();
        render(<Button variant="primary" onClick={handleClick}>Click me</Button>);

        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should be disabled when disabled prop is true', () => {
        render(<Button variant="primary" disabled>Disabled</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });
});

describe('Card', () => {
    it('should render title and children', () => {
        render(
            <Card title="Card Title">
                <p>Card content</p>
            </Card>
        );

        expect(screen.getByText('Card Title')).toBeInTheDocument();
        expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('should render optional subtitle', () => {
        render(
            <Card title="Title" subtitle="Subtitle">
                Content
            </Card>
        );

        expect(screen.getByText('Subtitle')).toBeInTheDocument();
    });

    it('should render optional footer', () => {
        render(
            <Card title="Title" footer={<button>Action</button>}>
                Content
            </Card>
        );

        expect(screen.getByRole('button', { name: /action/i })).toBeInTheDocument();
    });
});

describe('UserProfile', () => {
    it('should render user information', () => {
        render(
            <UserProfile
                name="John Doe"
                email="john@example.com"
            />
        );

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('john@example.com')).toBeInTheDocument();
    });

    it('should render avatar when provided', () => {
        render(
            <UserProfile
                name="John Doe"
                email="john@example.com"
                avatar="https://example.com/avatar.jpg"
            />
        );

        const avatar = screen.getByRole('img', { name: /john doe/i });
        expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg');
    });

    it('should render bio when provided', () => {
        render(
            <UserProfile
                name="John Doe"
                email="john@example.com"
                bio="Software developer"
            />
        );

        expect(screen.getByText('Software developer')).toBeInTheDocument();
    });
});

// ============================================================================
// PART 2: HOOKS TESTS
// ============================================================================

describe('Counter', () => {
    it('should start with count of 0', () => {
        render(<Counter />);
        expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
    });

    it('should increment count when increment button clicked', () => {
        render(<Counter />);

        fireEvent.click(screen.getByRole('button', { name: /increment/i }));
        expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
    });

    it('should decrement count when decrement button clicked', () => {
        render(<Counter />);

        fireEvent.click(screen.getByRole('button', { name: /decrement/i }));
        expect(screen.getByText(/count: -1/i)).toBeInTheDocument();
    });
});

describe('ReducerCounter', () => {
    it('should handle all action types', () => {
        render(<ReducerCounter />);

        // Initial state
        expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
        expect(screen.getByText(/history: 0/i)).toBeInTheDocument();

        // Increment
        fireEvent.click(screen.getByRole('button', { name: /\+1/i }));
        expect(screen.getByText(/count: 1/i)).toBeInTheDocument();

        // Decrement
        fireEvent.click(screen.getByRole('button', { name: /-1/i }));
        expect(screen.getByText(/count: 0/i)).toBeInTheDocument();

        // Set to 10
        fireEvent.click(screen.getByRole('button', { name: /set to 10/i }));
        expect(screen.getByText(/count: 10/i)).toBeInTheDocument();

        // Reset
        fireEvent.click(screen.getByRole('button', { name: /reset/i }));
        expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
    });

    it('should maintain history of all changes', () => {
        render(<ReducerCounter />);

        fireEvent.click(screen.getByRole('button', { name: /\+1/i }));
        fireEvent.click(screen.getByRole('button', { name: /\+1/i }));
        fireEvent.click(screen.getByRole('button', { name: /-1/i }));

        expect(screen.getByText(/history: 0, 1, 2, 1/i)).toBeInTheDocument();
    });
});

// ============================================================================
// PART 3: CONTEXT TESTS
// ============================================================================

describe('AuthContext', () => {
    it('should provide authentication state', () => {
        render(
            <AuthProvider>
                <LoginButton />
            </AuthProvider>
        );

        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    it('should login user', async () => {
        render(
            <AuthProvider>
                <LoginButton />
            </AuthProvider>
        );

        fireEvent.click(screen.getByRole('button', { name: /login/i }));

        await waitFor(() => {
            expect(screen.getByText(/welcome, john doe!/i)).toBeInTheDocument();
        });
    });

    it('should logout user', async () => {
        render(
            <AuthProvider>
                <LoginButton />
            </AuthProvider>
        );

        // Login
        fireEvent.click(screen.getByRole('button', { name: /login/i }));

        await waitFor(() => {
            expect(screen.getByText(/welcome/i)).toBeInTheDocument();
        });

        // Logout
        fireEvent.click(screen.getByRole('button', { name: /logout/i }));

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
        });
    });

    it('should throw error when useAuth used outside provider', () => {
        // Suppress console.error for this test
        const originalError = console.error;
        console.error = jest.fn();

        expect(() => {
            render(<LoginButton />);
        }).toThrow('useAuth must be used within AuthProvider');

        console.error = originalError;
    });
});

// ============================================================================
// PART 4: GENERIC COMPONENT TESTS
// ============================================================================

describe('List', () => {
    interface TestItem {
        id: number;
        name: string;
    }

    const items: TestItem[] = [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
        { id: 3, name: 'Item 3' },
    ];

    it('should render all items', () => {
        render(
            <List
                items={items}
                renderItem={(item) => <span>{item.name}</span>}
            />
        );

        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
        expect(screen.getByText('Item 3')).toBeInTheDocument();
    });

    it('should handle item selection', () => {
        const onSelect = jest.fn();

        render(
            <List
                items={items}
                renderItem={(item) => <span>{item.name}</span>}
                onSelect={onSelect}
            />
        );

        fireEvent.click(screen.getByText('Item 2'));
        expect(onSelect).toHaveBeenCalledWith(items[1]);
    });

    it('should use custom key extractor', () => {
        const { container } = render(
            <List
                items={items}
                renderItem={(item) => <span>{item.name}</span>}
                keyExtractor={(item) => `custom-${item.id}`}
            />
        );

        // Check that keys are generated correctly (implementation detail)
        const listItems = container.querySelectorAll('li');
        expect(listItems).toHaveLength(3);
    });
});

describe('Table', () => {
    interface User {
        id: number;
        name: string;
        email: string;
    }

    const users: User[] = [
        { id: 1, name: 'Alice', email: 'alice@example.com' },
        { id: 2, name: 'Bob', email: 'bob@example.com' },
    ];

    it('should render table headers', () => {
        render(
            <Table
                data={users}
                keyExtractor={(user) => user.id}
                columns={[
                    { key: 'id', header: 'ID' },
                    { key: 'name', header: 'Name' },
                    { key: 'email', header: 'Email' },
                ]}
            />
        );

        expect(screen.getByText('ID')).toBeInTheDocument();
        expect(screen.getByText('Name')).toBeInTheDocument();
        expect(screen.getByText('Email')).toBeInTheDocument();
    });

    it('should render table data', () => {
        render(
            <Table
                data={users}
                keyExtractor={(user) => user.id}
                columns={[
                    { key: 'id', header: 'ID' },
                    { key: 'name', header: 'Name' },
                ]}
            />
        );

        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.getByText('Bob')).toBeInTheDocument();
    });

    it('should use custom render function', () => {
        render(
            <Table
                data={users}
                keyExtractor={(user) => user.id}
                columns={[
                    {
                        key: 'email',
                        header: 'Email',
                        render: (email) => <a href={`mailto:${email}`}>{email}</a>,
                    },
                ]}
            />
        );

        const link = screen.getByRole('link', { name: /alice@example.com/i });
        expect(link).toHaveAttribute('href', 'mailto:alice@example.com');
    });
});

// ============================================================================
// PART 5: FORM TESTS
// ============================================================================

describe('SignupForm', () => {
    it('should render all form fields', () => {
        render(<SignupForm />);

        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/terms/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    });

    it('should update form fields on input', () => {
        render(<SignupForm />);

        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        fireEvent.change(nameInput, { target: { value: 'John Doe' } });

        expect(nameInput.value).toBe('John Doe');
    });

    it('should validate required fields', () => {
        render(<SignupForm />);

        fireEvent.click(screen.getByRole('button', { name: /submit/i }));

        expect(screen.getByText(/name is required/i)).toBeInTheDocument();
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    });

    it('should validate age requirement', () => {
        render(<SignupForm />);

        const nameInput = screen.getByLabelText(/name/i);
        const emailInput = screen.getByLabelText(/email/i);
        const ageInput = screen.getByLabelText(/age/i);

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(ageInput, { target: { value: '15' } });

        fireEvent.click(screen.getByRole('button', { name: /submit/i }));

        expect(screen.getByText(/must be 18 or older/i)).toBeInTheDocument();
    });

    it('should validate terms acceptance', () => {
        render(<SignupForm />);

        const nameInput = screen.getByLabelText(/name/i);
        const emailInput = screen.getByLabelText(/email/i);
        const ageInput = screen.getByLabelText(/age/i);

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(ageInput, { target: { value: '25' } });

        fireEvent.click(screen.getByRole('button', { name: /submit/i }));

        expect(screen.getByText(/must accept the terms/i)).toBeInTheDocument();
    });

    it('should submit valid form', () => {
        const consoleSpy = jest.spyOn(console, 'log');
        render(<SignupForm />);

        const nameInput = screen.getByLabelText(/name/i);
        const emailInput = screen.getByLabelText(/email/i);
        const ageInput = screen.getByLabelText(/age/i);
        const termsCheckbox = screen.getByLabelText(/terms/i);

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(ageInput, { target: { value: '25' } });
        fireEvent.click(termsCheckbox);

        fireEvent.click(screen.getByRole('button', { name: /submit/i }));

        expect(consoleSpy).toHaveBeenCalledWith(
            'Form submitted:',
            expect.objectContaining({
                name: 'John Doe',
                email: 'john@example.com',
                age: '25',
                terms: true,
            })
        );

        consoleSpy.mockRestore();
    });
});

// ============================================================================
// PART 6: CUSTOM HOOKS TESTS
// ============================================================================

describe('useLocalStorage', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('should return initial value when localStorage is empty', () => {
        const { result } = renderHook(() => useLocalStorage('test', 'initial'));

        expect(result.current[0]).toBe('initial');
    });

    it('should update localStorage when value changes', () => {
        const { result } = renderHook(() => useLocalStorage('test', 'initial'));

        act(() => {
            result.current[1]('updated');
        });

        expect(result.current[0]).toBe('updated');
        expect(localStorage.getItem('test')).toBe(JSON.stringify('updated'));
    });

    it('should retrieve value from localStorage on mount', () => {
        localStorage.setItem('test', JSON.stringify('stored'));

        const { result } = renderHook(() => useLocalStorage('test', 'initial'));

        expect(result.current[0]).toBe('stored');
    });

    it('should support function updates', () => {
        const { result } = renderHook(() => useLocalStorage('count', 0));

        act(() => {
            result.current[1]((prev) => prev + 1);
        });

        expect(result.current[0]).toBe(1);
    });
});

describe('useDebounce', () => {
    jest.useFakeTimers();

    it('should return initial value immediately', () => {
        const { result } = renderHook(() => useDebounce('test', 500));

        expect(result.current).toBe('test');
    });

    it('should debounce value changes', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        expect(result.current).toBe('initial');

        rerender({ value: 'updated', delay: 500 });

        // Value shouldn't change immediately
        expect(result.current).toBe('initial');

        // Fast-forward time
        act(() => {
            jest.advanceTimersByTime(500);
        });

        // Now value should be updated
        expect(result.current).toBe('updated');
    });

    afterAll(() => {
        jest.useRealTimers();
    });
});

// ============================================================================
// PART 7: REF TESTS
// ============================================================================

describe('FocusInput', () => {
    it('should focus input when button clicked', () => {
        render(<FocusInput />);

        const input = screen.getByRole('textbox') as HTMLInputElement;
        const button = screen.getByRole('button', { name: /focus input/i });

        expect(document.activeElement).not.toBe(input);

        fireEvent.click(button);

        expect(document.activeElement).toBe(input);
    });
});

describe('FancyInput', () => {
    it('should render with label', () => {
        render(<FancyInput label="Username" />);

        expect(screen.getByText('Username')).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('should forward ref correctly', () => {
        const ref = React.createRef<HTMLInputElement>();
        render(<FancyInput ref={ref} label="Username" />);

        expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });
});

describe('CounterRef', () => {
    it('should expose imperative handle methods', () => {
        const ref = React.createRef<any>();
        render(<CounterRef ref={ref} initialCount={5} />);

        expect(screen.getByText(/count: 5/i)).toBeInTheDocument();

        act(() => {
            ref.current?.increment();
        });

        expect(screen.getByText(/count: 6/i)).toBeInTheDocument();

        act(() => {
            ref.current?.decrement();
        });

        expect(screen.getByText(/count: 5/i)).toBeInTheDocument();

        act(() => {
            ref.current?.reset();
        });

        expect(screen.getByText(/count: 5/i)).toBeInTheDocument();
    });
});

// ============================================================================
// PART 8: ADVANCED PATTERN TESTS
// ============================================================================

describe('MouseTracker', () => {
    it('should render with mouse position', () => {
        render(
            <MouseTracker>
                {({ x, y }) => <div data-testid="position">{`${x},${y}`}</div>}
            </MouseTracker>
        );

        expect(screen.getByTestId('position')).toBeInTheDocument();
    });
});

describe('Tabs', () => {
    it('should render all tabs', () => {
        render(
            <Tabs defaultTab="tab1">
                <Tabs.List>
                    <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="tab1">Content 1</Tabs.Panel>
                <Tabs.Panel value="tab2">Content 2</Tabs.Panel>
            </Tabs>
        );

        expect(screen.getByRole('button', { name: /tab 1/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /tab 2/i })).toBeInTheDocument();
    });

    it('should show default tab content', () => {
        render(
            <Tabs defaultTab="tab1">
                <Tabs.List>
                    <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="tab1">Content 1</Tabs.Panel>
                <Tabs.Panel value="tab2">Content 2</Tabs.Panel>
            </Tabs>
        );

        expect(screen.getByText('Content 1')).toBeInTheDocument();
        expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
    });

    it('should switch tabs on click', () => {
        render(
            <Tabs defaultTab="tab1">
                <Tabs.List>
                    <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="tab1">Content 1</Tabs.Panel>
                <Tabs.Panel value="tab2">Content 2</Tabs.Panel>
            </Tabs>
        );

        fireEvent.click(screen.getByRole('button', { name: /tab 2/i }));

        expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
        expect(screen.getByText('Content 2')).toBeInTheDocument();
    });
});
