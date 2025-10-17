import type { Product } from '../models/product-model'
import { Result } from '../../../shared/models/result'

const BASE_URL = 'https://fakestoreapi.com'

export async function getProduct(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch product with id ${id}: ${response.statusText}`)
  }

  const product: Product = await response.json()
  return product
}

export async function getProducts(ids: number[]): Promise<Result<Product[]>> {
  try {
    const fetchPromises = ids.map(id => getProduct(id))
    const products = await Promise.all(fetchPromises)
    return Result.success(products)
  } catch (error) {
    const err = error instanceof Error ? error : new Error('Unknown error occurred')
    return Result.failure(
      'Failed to fetch products',
      `Could not fetch products for IDs: ${ids.join(', ')}`,
      err
    )
  }
}

