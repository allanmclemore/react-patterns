import SearchBar from '../../components/search-bar/search-bar'
import SearchTags from '../../components/search-tags/search-tags'
import SearchResults from '../../components/search-results/search-results'
import './search-view.scss'

export default function SearchView() {
  return (
    <div className="search-view">
      <div className="search-view__container">
        <SearchBar />
        <SearchTags />
        <SearchResults />
      </div>
    </div>
  )
}


