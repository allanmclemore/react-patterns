# No Inline Functions in Render Return Value

## Rule
Avoid defining inline arrow functions directly in JSX attributes within the render return value. Instead, extract them as named function declarations within the component.

## Why?
- **Readability**: Named functions are easier to understand and reason about
- **Maintainability**: Logic is centralized and easier to update
- **Testability**: Named functions can be more easily tested
- **Performance**: Reduces the creation of new function instances on each render (though React optimizes this in many cases)
- **Debugging**: Named functions appear in stack traces with meaningful names

## ❌ Bad Example

```tsx
export default function SearchTags() {
  const searchTerms = useSearchViewStore(state => state.searchTerms)
  const removeSearchTerm = useSearchViewStore(state => state.removeSearchTerm)
  const clearSearchResults = useSearchViewStore(state => state.clearSearchResults)

  return (
    <div className="search-tags">
      <TagGroup>
        {searchTerms.map(term => (
          <Tag
            key={term}
            dismissible
            appearance="outline"
            dismissIcon={{ onClick: async (e) => {
              // Complex logic inline - hard to read and maintain
              e.stopPropagation()
              console.log('Dismiss clicked for term:', term)
              removeSearchTerm(term)
              
              const updatedTerms = useSearchViewStore.getState().searchTerms
              const productIds = updatedTerms
                .map(t => parseInt(t, 10))
                .filter(id => !isNaN(id))
              
              if (productIds.length > 0) {
                await updateSearchResults(productIds)
              } else {
                clearSearchResults()
              }
            }}}
          >
            {term.toLowerCase()}
          </Tag>
        ))}
      </TagGroup>
    </div>
  )
}
```

**Problems:**
- Logic is buried inside JSX, making it hard to read
- Difficult to locate and update the handler logic
- Hard to test in isolation
- Creates visual clutter in the render method

## ✅ Good Example

```tsx
export default function SearchTags() {
  const searchTerms = useSearchViewStore(state => state.searchTerms)
  const removeSearchTerm = useSearchViewStore(state => state.removeSearchTerm)
  const clearSearchResults = useSearchViewStore(state => state.clearSearchResults)

  // Named handler function - clear purpose and easy to maintain
  const handleRemoveSearchTerm = async (term: string, e: React.MouseEvent) => {
    e.stopPropagation()
    console.log('Dismiss clicked for term:', term)
    removeSearchTerm(term)
    
    // Get updated search terms after removal
    const updatedTerms = useSearchViewStore.getState().searchTerms
    
    // Convert to product IDs and update search results
    const productIds = updatedTerms
      .map(t => parseInt(t, 10))
      .filter(id => !isNaN(id))
    
    if (productIds.length > 0) {
      await updateSearchResults(productIds)
    } else {
      // Clear results when no tags remain
      clearSearchResults()
    }
  }

  return (
    <div className="search-tags">
      <TagGroup>
        {searchTerms.map(term => (
          <Tag
            key={term}
            dismissible
            appearance="outline"
            dismissIcon={{ onClick: (e) => handleRemoveSearchTerm(term, e) }}
          >
            {term.toLowerCase()}
          </Tag>
        ))}
      </TagGroup>
    </div>
  )
}
```

**Benefits:**
- Clean, readable JSX
- Logic is clearly defined with a descriptive name
- Easy to find and modify handler logic
- Can be tested independently if needed
- Self-documenting code

## When to Extract

Extract inline functions when:
- The function body is more than 1-2 simple lines
- The logic performs side effects (API calls, state updates)
- The function contains business logic
- Multiple operations are chained together
- The function would benefit from comments to explain its purpose

## Simple Cases Exception

It's acceptable to use inline functions for trivial cases:

```tsx
// OK - simple, one-line operation
<Button onClick={() => setIsOpen(true)}>Open</Button>

// OK - simple prop forwarding
<Input onChange={(e) => setValue(e.target.value)} />
```

However, even for simple cases, consider extracting if it improves clarity or if you anticipate the logic growing.

## Related Patterns
- Use `useCallback` for handler functions that are dependencies in `useEffect` or passed to memoized child components
- Consider moving complex handler logic to custom hooks or handler files for better separation of concerns

