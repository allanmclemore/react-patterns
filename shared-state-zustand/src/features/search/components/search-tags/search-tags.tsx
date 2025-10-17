import { Tag, TagGroup } from '@fluentui/react-tags'
import { Button } from '@fluentui/react-components'
import { DismissCircleRegular } from '@fluentui/react-icons'
import { useSearchViewStore } from '../../stores/search-view-store'
import { updateSearchResults } from '../../handlers/update-search-results-handler'
import './search-tags.scss'

export default function SearchTags() {
  const searchTerms = useSearchViewStore(state => state.searchTerms)
  const removeSearchTerm = useSearchViewStore(state => state.removeSearchTerm)
  const clearSearchTerms = useSearchViewStore(state => state.clearSearchTerms)
  const clearSearchResults = useSearchViewStore(state => state.clearSearchResults)

  if (searchTerms.length === 0) {
    return null
  }

  const handleClearAll = () => {
    clearSearchTerms()
    clearSearchResults()
  }

  return (
    <div className="search-tags">
      <Button
        appearance="subtle"
        size="small"
        icon={<DismissCircleRegular />}
        onClick={handleClearAll}
        className="search-tags__clear-button"
      >
        Clear All
      </Button>
      <TagGroup>
        {searchTerms.map(term => (
          <Tag
            key={term}
            dismissible
            appearance="outline"
            dismissIcon={{ onClick: async (e) => {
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
            }}}
            className="search-tags__tag"
          >
            {term.toLowerCase()}
          </Tag>
        ))}
      </TagGroup>
    </div>
  )
}
