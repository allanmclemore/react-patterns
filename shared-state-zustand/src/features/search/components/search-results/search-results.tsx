import {
  DataGrid,
  DataGridBody,
  DataGridRow,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridCell,
  TableCellLayout,
  createTableColumn,
} from '@fluentui/react-components'
import type { TableColumnDefinition } from '@fluentui/react-components'
import { useSearchViewStore } from '../../stores/search-view-store'
import type { Product } from '../../models/product-model'
import './search-results.scss'

export default function SearchResults() {
  const searchResults = useSearchViewStore(state => state.searchResults)

  const columns: TableColumnDefinition<Product>[] = [
    createTableColumn<Product>({
      columnId: 'id',
      compare: (a, b) => a.id - b.id,
      renderHeaderCell: () => 'Id',
      renderCell: (item) => (
        <TableCellLayout>{item.id}</TableCellLayout>
      ),
    }),
    createTableColumn<Product>({
      columnId: 'title',
      compare: (a, b) => a.title.localeCompare(b.title),
      renderHeaderCell: () => 'Title',
      renderCell: (item) => (
        <TableCellLayout>{item.title}</TableCellLayout>
      ),
    }),
    createTableColumn<Product>({
      columnId: 'price',
      compare: (a, b) => a.price - b.price,
      renderHeaderCell: () => 'Price',
      renderCell: (item) => (
        <TableCellLayout>${item.price.toFixed(2)}</TableCellLayout>
      ),
    }),
    createTableColumn<Product>({
      columnId: 'category',
      compare: (a, b) => a.category.localeCompare(b.category),
      renderHeaderCell: () => 'Category',
      renderCell: (item) => (
        <TableCellLayout>{item.category}</TableCellLayout>
      ),
    }),
  ]

  // Handle idle state - no search performed yet
  if (searchResults.isIdle()) {
    return null
  }

  // Handle loading state
  if (searchResults.isLoading()) {
    return (
      <div className="search-results">
        <div className="search-results__loading">Loading products...</div>
      </div>
    )
  }

  // Handle failure state
  if (searchResults.isFailure() && searchResults.Error) {
    return (
      <div className="search-results">
        <div className="search-results__error">
          <strong>Error:</strong> {searchResults.Error.message}
          <br />
          <small>{searchResults.Error.details}</small>
        </div>
      </div>
    )
  }

  // Handle success state with no results
  if (searchResults.isSuccess() && (!searchResults.Value || searchResults.Value.length === 0)) {
    return (
      <div className="search-results">
        <div className="search-results__empty">No products found.</div>
      </div>
    )
  }

  // Handle success state with results
  if (searchResults.isSuccess() && searchResults.Value) {
    return (
      <div className="search-results">
        <DataGrid
          items={searchResults.Value}
          columns={columns}
          sortable
          className="search-results__grid"
        >
          <DataGridHeader>
            <DataGridRow>
              {({ renderHeaderCell }) => (
                <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
              )}
            </DataGridRow>
          </DataGridHeader>
          <DataGridBody<Product>>
            {({ item, rowId }) => (
              <DataGridRow<Product> key={rowId}>
                {({ renderCell }) => (
                  <DataGridCell>{renderCell(item)}</DataGridCell>
                )}
              </DataGridRow>
            )}
          </DataGridBody>
        </DataGrid>
      </div>
    )
  }

  return null
}

