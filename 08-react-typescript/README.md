# Project 08: React + TypeScript ⚛️ ⭐⭐⭐

> **Build type-safe React applications with confidence**

## 🎯 Learning Objectives

- Type React components properly
- Master hooks with TypeScript (useState, useEffect, useContext, useReducer)
- Build generic reusable components
- Type event handlers correctly
- Use Context API with full type safety
- Apply advanced patterns (render props, HOCs, compound components)

## 🤔 Why This Matters

React + TypeScript is the industry standard for large frontend applications.
Companies like Airbnb, Facebook, and Microsoft use this combination for:
- Preventing props mismatches
- Safe refactoring of component APIs
- Better IDE support (autocomplete, inline docs)
- Catching state management bugs at compile time

## 🎯 What You'll Build

A complete Todo application with:
- ✅ Generic List component
- ✅ Form validation with typed state
- ✅ Context API for global state
- ✅ Custom hooks with proper typing
- ✅ Event handling (onClick, onChange, onSubmit)
- ✅ Refs and forwardRef patterns

## 💻 Key Patterns

### Functional Components
```typescript
interface ButtonProps {
    variant: 'primary' | 'secondary';
    onClick: () => void;
    children: React.ReactNode;
}

function Button({ variant, onClick, children }: ButtonProps) {
    return (
        <button className={variant} onClick={onClick}>
            {children}
        </button>
    );
}
```

### Generic Components
```typescript
interface ListProps<T> {
    items: T[];
    renderItem: (item: T) => React.ReactNode;
    onSelect: (item: T) => void;
}

function List<T extends { id: string }>({ items, renderItem, onSelect }: ListProps<T>) {
    return (
        <ul>
            {items.map(item => (
                <li key={item.id} onClick={() => onSelect(item)}>
                    {renderItem(item)}
                </li>
            ))}
        </ul>
    );
}
```

### Custom Hooks
```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            return initialValue;
        }
    });

    const setValue = (value: T | ((val: T) => T)) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue] as const;
}
```

**Time Estimate**: 5-7 hours
**Difficulty**: ⭐⭐⭐ Advanced
