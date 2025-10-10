export interface PaginateResult<T> {
    items: Array<T>;
    next: number;
    page: number;
    prev: number;
    total: number;
    totalPages: number;
  }