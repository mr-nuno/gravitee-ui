import { BehaviorSubject, from } from 'rxjs'
import { tap } from 'rxjs/operators'
import { apiClient } from './axios.ts'
import type { Category, CategoriesResponse } from '@types'

const categories$ = new BehaviorSubject<Category[]>([])

const fetchCategories = () =>
  from(apiClient.get<CategoriesResponse>('/categories')).pipe(
    tap(({ data }) => { categories$.next(data.data) }),
  )

export const categoryService = {
  categories$,
  fetchCategories,
}
