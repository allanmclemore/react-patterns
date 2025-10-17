import { getProducts } from './get-product-handler'
import { useSearchViewStore } from '../stores/search-view-store'
import { Result } from '../../../shared/models/result'
import type { Product } from '../models/product-model'

export const updateSearchResults = async (ids: number[]) => {
  const { setSearchResults, setSearchResultsLoading } = useSearchViewStore.getState()
  
  // Set loading state
  setSearchResultsLoading()
  
  // Fetch products
  const result = await getProducts(ids)
  
  // Update with result (success or failure)
  setSearchResults(result)
  
  // Log errors if failure
  if (result.isFailure() && result.Error) {
    console.error('Failed to fetch products:', result.Error.message)
    console.error('Details:', result.Error.details)
    console.error('Error:', result.Error.error)
  }
}

