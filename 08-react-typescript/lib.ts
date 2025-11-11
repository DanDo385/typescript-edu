/**
 * ============================================================================
 * YOUR WORKSPACE: PROJECT 08 - REACT + TYPESCRIPT
 * ============================================================================
 *
 * This file contains TODO stubs for you to implement. Try to complete these
 * exercises before looking at solution.ts!
 *
 * INSTRUCTIONS:
 * 1. Read the README.md to understand the concepts
 * 2. Fill in the TODO sections below
 * 3. Run `npm test 08-react-typescript` to check your work
 * 4. Compare your solutions with solution.ts
 *
 * TIPS:
 * - Use interfaces for component props
 * - Provide explicit types for useState when initial value is null/undefined
 * - Use proper event types (MouseEvent, ChangeEvent, etc.)
 * - Return tuple with 'as const' from custom hooks
 * - Use generics for reusable components
 *
 * ============================================================================
 */

import React, {
    useState,
    useEffect,
    useContext,
    createContext,
    ReactNode,
    ChangeEvent,
    FormEvent,
} from 'react';

// ============================================================================
// EXERCISE 1: TYPED FUNCTIONAL COMPONENT
// ============================================================================

/**
 * TODO: Create a Badge component with TypeScript
 *
 * Requirements:
 * - Accept variant: 'success' | 'warning' | 'error' | 'info'
 * - Accept size: 'small' | 'medium' | 'large' (optional, default 'medium')
 * - Accept children: ReactNode
 * - Apply appropriate CSS classes based on props
 *
 * HINT: Use interface for props!
 */

export interface YourBadgeProps {
    // TODO: Define props
}

export function YourBadge(props: YourBadgeProps) {
    // TODO: Implement component
    return null;
}

// ============================================================================
// EXERCISE 2: FORM WITH TYPE-SAFE STATE
// ============================================================================

/**
 * TODO: Create a LoginForm component with proper typing
 *
 * Requirements:
 * - Email and password fields
 * - Form validation
 * - Submit handler
 * - Error display
 * - Type-safe form state
 *
 * HINT: Use ChangeEvent<HTMLInputElement> for input handlers
 */

interface YourLoginFormData {
    // TODO: Define form data structure
}

export function YourLoginForm() {
    // TODO: Implement form with useState
    // const [formData, setFormData] = useState<YourLoginFormData>(...);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        // TODO: Implement
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        // TODO: Implement
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* TODO: Implement form fields */}
        </form>
    );
}

// ============================================================================
// EXERCISE 3: CUSTOM HOOK
// ============================================================================

/**
 * TODO: Create a useToggle custom hook
 *
 * Requirements:
 * - Manage boolean state
 * - Provide toggle, setTrue, setFalse functions
 * - Return tuple with proper types
 *
 * HINT: Use 'as const' to preserve tuple type!
 */

export function useYourToggle(initialValue: boolean = false) {
    // TODO: Implement
    // return [value, { toggle, setTrue, setFalse }] as const;
}

// ============================================================================
// EXERCISE 4: CONTEXT WITH TYPESCRIPT
// ============================================================================

/**
 * TODO: Create a Theme context with TypeScript
 *
 * Requirements:
 * - Support 'light' and 'dark' themes
 * - Provide theme state and toggleTheme function
 * - Create ThemeProvider component
 * - Create useTheme custom hook
 * - Throw error if useTheme used outside provider
 *
 * HINT: Use createContext with undefined default value!
 */

type YourTheme = 'light' | 'dark';

interface YourThemeContextType {
    // TODO: Define context type
}

// Create context
const YourThemeContext = createContext<YourThemeContextType | undefined>(undefined);

// Provider component
interface YourThemeProviderProps {
    children: ReactNode;
}

export function YourThemeProvider({ children }: YourThemeProviderProps) {
    // TODO: Implement provider
    return null;
}

// Custom hook
export function useYourTheme(): YourThemeContextType {
    // TODO: Implement hook
    // Remember to throw error if context is undefined
    throw new Error('Not implemented');
}

// ============================================================================
// EXERCISE 5: GENERIC COMPONENT
// ============================================================================

/**
 * TODO: Create a generic Select component
 *
 * Requirements:
 * - Accept array of options (generic type T)
 * - Accept value (type T)
 * - Accept onChange handler
 * - Accept getOptionLabel function to extract label from T
 * - Accept getOptionValue function to extract unique value from T
 *
 * HINT: Use constraint 'T extends { id: string | number }' or similar
 */

interface YourSelectProps<T> {
    // TODO: Define props with generics
}

export function YourSelect<T>(props: YourSelectProps<T>) {
    // TODO: Implement generic select component
    return null;
}

// ============================================================================
// EXERCISE 6: CUSTOM HOOK WITH API CALL
// ============================================================================

/**
 * TODO: Create a usePagination hook
 *
 * Requirements:
 * - Accept total items count
 * - Accept items per page
 * - Track current page
 * - Provide nextPage, prevPage, goToPage functions
 * - Calculate and provide totalPages, hasNextPage, hasPrevPage
 *
 * HINT: Return object with named properties for clarity
 */

interface YourUsePaginationResult {
    // TODO: Define return type
}

export function useYourPagination(
    totalItems: number,
    itemsPerPage: number
): YourUsePaginationResult {
    // TODO: Implement pagination logic
    throw new Error('Not implemented');
}

// ============================================================================
// EXERCISE 7: FORM VALIDATION HOOK
// ============================================================================

/**
 * TODO: Create a useFormValidation hook
 *
 * Requirements:
 * - Accept initial values (generic type T)
 * - Accept validation rules (Record<keyof T, (value: any) => string | undefined>)
 * - Track form values and errors
 * - Provide handleChange, handleSubmit functions
 * - Validate on blur or submit
 *
 * HINT: Use generics to infer form shape from initial values
 */

type YourValidationRules<T> = {
    [K in keyof T]?: (value: T[K]) => string | undefined;
};

interface YourUseFormValidationResult<T> {
    // TODO: Define return type
}

export function useYourFormValidation<T extends Record<string, any>>(
    initialValues: T,
    validationRules: YourValidationRules<T>
): YourUseFormValidationResult<T> {
    // TODO: Implement form validation
    throw new Error('Not implemented');
}

// ============================================================================
// EXERCISE 8: INFINITE SCROLL COMPONENT
// ============================================================================

/**
 * TODO: Create an InfiniteScroll component
 *
 * Requirements:
 * - Accept array of items (generic type T)
 * - Accept renderItem function
 * - Accept loadMore function
 * - Accept hasMore boolean
 * - Detect when user scrolls to bottom
 * - Call loadMore when bottom reached
 *
 * HINT: Use IntersectionObserver API with useEffect!
 */

interface YourInfiniteScrollProps<T> {
    // TODO: Define props
}

export function YourInfiniteScroll<T>(props: YourInfiniteScrollProps<T>) {
    // TODO: Implement infinite scroll
    // Use IntersectionObserver to detect when user reaches bottom
    return null;
}

// ============================================================================
// EXERCISE 9: MODAL COMPONENT WITH PORTAL
// ============================================================================

/**
 * TODO: Create a Modal component using React Portal
 *
 * Requirements:
 * - Accept isOpen boolean
 * - Accept onClose function
 * - Accept children
 * - Render in document.body using createPortal
 * - Close on ESC key press
 * - Close on backdrop click
 *
 * HINT: Use ReactDOM.createPortal and useEffect for keyboard listener
 */

interface YourModalProps {
    // TODO: Define props
}

export function YourModal(props: YourModalProps) {
    // TODO: Implement modal with portal
    return null;
}

// ============================================================================
// EXERCISE 10: DRAG AND DROP LIST
// ============================================================================

/**
 * TODO: Create a draggable list component
 *
 * Requirements:
 * - Accept array of items (generic type T)
 * - Accept renderItem function
 * - Enable drag and drop reordering
 * - Call onReorder when order changes
 * - Use HTML5 drag and drop API
 *
 * HINT: Use onDragStart, onDragOver, onDrop events!
 */

interface YourDraggableListProps<T> {
    // TODO: Define props
}

export function YourDraggableList<T>(props: YourDraggableListProps<T>) {
    // TODO: Implement drag and drop
    return null;
}

// ============================================================================
// EXERCISE 11: AUTOCOMPLETE COMPONENT
// ============================================================================

/**
 * TODO: Create an Autocomplete component
 *
 * Requirements:
 * - Accept array of suggestions (generic type T)
 * - Accept value (string)
 * - Accept onChange handler
 * - Accept onSelect handler
 * - Accept getSuggestionLabel function
 * - Filter suggestions based on input
 * - Show dropdown with filtered suggestions
 * - Support keyboard navigation (arrow keys, enter)
 *
 * HINT: Use useEffect to filter suggestions when input changes
 */

interface YourAutocompleteProps<T> {
    // TODO: Define props
}

export function YourAutocomplete<T>(props: YourAutocompleteProps<T>) {
    // TODO: Implement autocomplete
    return null;
}

// ============================================================================
// EXERCISE 12: VIRTUALIZED LIST
// ============================================================================

/**
 * TODO: Create a VirtualizedList component for large lists
 *
 * Requirements:
 * - Accept array of items (generic type T)
 * - Accept item height (fixed height per item)
 * - Accept container height
 * - Accept renderItem function
 * - Only render visible items + buffer
 * - Update visible range on scroll
 *
 * HINT: Calculate visible range based on scrollTop and item height!
 */

interface YourVirtualizedListProps<T> {
    // TODO: Define props
}

export function YourVirtualizedList<T>(props: YourVirtualizedListProps<T>) {
    // TODO: Implement virtualization
    // Calculate: startIndex, endIndex based on scroll position
    // Render only items in visible range
    return null;
}

// ============================================================================
// BONUS EXERCISE: ADVANCED PATTERNS
// ============================================================================

/**
 * TODO: Create a compound component for Accordion
 *
 * Requirements:
 * - Accordion container component
 * - Accordion.Item component
 * - Accordion.Header component (clickable)
 * - Accordion.Content component (collapsible)
 * - Support multiple items
 * - Support single vs multiple open items
 * - Use Context to share state between components
 *
 * HINT: Similar to Tabs pattern in solution.ts!
 */

interface YourAccordionProps {
    // TODO: Define props
    children: ReactNode;
    multiple?: boolean; // Allow multiple items open
}

export function YourAccordion(props: YourAccordionProps) {
    // TODO: Implement accordion container
    return null;
}

// Add sub-components:
// YourAccordion.Item
// YourAccordion.Header
// YourAccordion.Content
