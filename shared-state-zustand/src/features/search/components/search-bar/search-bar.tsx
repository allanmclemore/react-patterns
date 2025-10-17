import { useState } from 'react'
import { Button, Label, Input, Field } from '@fluentui/react-components'
import { useSearchViewStore } from '../../stores/search-view-store'
import { updateSearchResults } from '../../handlers/update-search-results-handler'
import './search-bar.scss'

type SearchBarProps = {
  className?: string
}

export default function SearchBar({ className }: SearchBarProps) {
  const [currentTerm, setCurrentTerm] = useState('')
  const [validationError, setValidationError] = useState('')
  const { addSearchTerm, searchTerms } = useSearchViewStore()

  const handleAddTerm = () => {
    const trimmed = currentTerm.trim()
    
    // Don't validate if input is empty - just do nothing
    if (!trimmed) {
      return
    }
    
    // Check for invalid characters (commas, decimals, negative signs, etc.)
    if (!/^\d+$/.test(trimmed)) {
      setValidationError('Please enter numbers only (no commas, decimals, or special characters)')
      return
    }
    
    // Check for leading zeros
    if (trimmed.length > 1 && trimmed.startsWith('0')) {
      setValidationError('Product ID cannot have leading zeros')
      return
    }
    
    // Validate that the input is a number greater than zero
    const numericValue = parseInt(trimmed, 10)
    if (isNaN(numericValue) || numericValue <= 0) {
      setValidationError('Product ID must be 1 or higher')
      return
    }
    
    // Clear validation error if valid
    setValidationError('')
    addSearchTerm(trimmed)
    setCurrentTerm('')
  }

  const handleInputChange = (value: string) => {
    setCurrentTerm(value)
    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError('')
    }
  }

  const handleSearch = async () => {
    // Convert search terms to product IDs (assuming search terms are numeric product IDs)
    const productIds = searchTerms
      .map(term => parseInt(term, 10))
      .filter(id => !isNaN(id))
    
    if (productIds.length > 0) {
      await updateSearchResults(productIds)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTerm()
    }
  }

  return (
    <div className={`search-bar ${className ?? ''}`}>
      <div className="search-bar__field-group">
        <Label className="search-bar__label" htmlFor="search-input">
          Product ID Search
        </Label>
        <Field
          validationMessage={validationError}
          validationState={validationError ? 'error' : 'none'}
        >
          <Input
            id="search-input"
            className="search-bar__input search-input--borderless"
            value={currentTerm}
            onChange={(_, data) => handleInputChange(data.value)}
            onKeyDown={handleKeyDown}
            placeholder="Product ID"
            appearance="filled-lighter"
            size="large"
          />
        </Field>
      </div>
      <Button appearance="secondary" size="large" onClick={handleAddTerm}>
        Add ProductID
      </Button>
      <Button appearance="primary" size="large" onClick={handleSearch}>
        Search
      </Button>
    </div>
  )
}


