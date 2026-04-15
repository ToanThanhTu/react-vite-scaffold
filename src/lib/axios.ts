import axios, { AxiosError, type AxiosInstance } from 'axios'

export interface ApiResponse<T> {
  data: T
  message?: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export function createAxiosInstance(baseURL: string): AxiosInstance {
  const instance = axios.create({
    baseURL,
    timeout: 10_000,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  instance.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (error instanceof AxiosError) {
        throw new ApiError(
          error.message,
          error.response?.status ?? 0,
          error.response?.data,
        )
      }
      throw error
    },
  )

  return instance
}
