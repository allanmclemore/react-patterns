import { create } from 'zustand'
import type { Product } from '../models/product-model'
import { getProducts } from '../handlers/get-product-handler'
import { Result } from '../../../shared/models/result'

interface SearchViewStore {
  searchTerms: string[]
  searchResults: Result<Product[]>
  addSearchTerm: (term: string) => void
  removeSearchTerm: (term: string) => void
  clearSearchTerms: () => void
  setSearchResults: (results: Product[]) => void
  clearSearchResults: () => void
  updateSearchResults: (ids: number[]) => Promise<void>
}

export const useSearchViewStore = create<SearchViewStore>((set, get) => ({
  searchTerms: [],
  searchResults: Result.idle<Product[]>(),

  addSearchTerm: (term: string) => {
    const trimmedTerm = term.trim()
    if (!trimmedTerm) return

    const { searchTerms } = get()
    
    // Case-insensitive duplicate detection
    const isDuplicate = searchTerms.some(
      existingTerm => existingTerm.toLowerCase() === trimmedTerm.toLowerCase()
    )

    if (!isDuplicate) {
      set(state => ({
        searchTerms: [...state.searchTerms, trimmedTerm]
      }))
    }
  },

  removeSearchTerm: (term: string) => {
    console.log('removeSearchTerm called with:', term)
    set(state => {
      const newTerms = state.searchTerms.filter(
        existingTerm => existingTerm.toLowerCase() !== term.toLowerCase()
      )
      console.log('Current terms:', state.searchTerms)
      console.log('New terms after filter:', newTerms)
      return { searchTerms: newTerms }
    })
  },

  clearSearchTerms: () => {
    set({ searchTerms: [] })
  },

  setSearchResults: (results: Product[]) => {
    set({ searchResults: Result.success(results) })
  },

  clearSearchResults: () => {
    set({ searchResults: Result.idle<Product[]>() })
  },

  updateSearchResults: async (ids: number[]) => {
    // Set loading state
    set({ searchResults: Result.loading<Product[]>() })
    
    // Fetch products
    const result = await getProducts(ids)
    
    // Update with result (success or failure)
    set({ searchResults: result })
    
    // Log errors if failure
    if (result.isFailure() && result.Error) {
      console.error('Failed to fetch products:', result.Error.message)
      console.error('Details:', result.Error.details)
      console.error('Error:', result.Error.error)
    }
  }
}))

