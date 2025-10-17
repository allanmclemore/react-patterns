import { Tag, TagGroup } from '@fluentui/react-tags'
import { Button } from '@fluentui/react-components'
import { DismissCircleRegular } from '@fluentui/react-icons'
import { useSearchViewStore } from '../../stores/search-view-store'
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
            dismissIcon={{ onClick: (e) => {
              e.stopPropagation()
              console.log('Dismiss clicked for term:', term)
              removeSearchTerm(term)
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
