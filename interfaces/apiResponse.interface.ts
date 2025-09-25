type HttpStatusCode = 200 | 201 | 400 | 401 | 404 | 500;

export interface ApiResponse<T> {
  status: HttpStatusCode;
  message: string;
  data: T | T[] | [];
}

export interface ApiResponseWithPagination<T> extends ApiResponse<T> {
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
