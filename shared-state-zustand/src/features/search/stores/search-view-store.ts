import { create } from 'zustand'
import type { Product } from '../models/product-model'
import { Result } from '../../../shared/models/result'

interface SearchViewStore {
  searchTerms: string[]
  searchResults: Result<Product[]>
  addSearchTerm: (term: string) => void
  removeSearchTerm: (term: string) => void
  clearSearchTerms: () => void
  setSearchResults: (results: Result<Product[]>) => void
  setSearchResultsLoading: () => void
  clearSearchResults: () => void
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

  setSearchResults: (results: Result<Product[]>) => {
    set({ searchResults: results })
  },

  setSearchResultsLoading: () => {
    set({ searchResults: Result.loading<Product[]>() })
  },

  clearSearchResults: () => {
    set({ searchResults: Result.idle<Product[]>() })
  }
}))

