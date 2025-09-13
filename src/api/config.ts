// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__ ? 'http://localhost:3000/api' : 'https://your-production-api.com/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// API Headers
export const getHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

// HTTP Methods
export enum HTTP_METHODS {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}

// Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface ApiError {
  message: string;
  status: number;
  errors?: string[];
}

// Generic API client (for when you switch to real API)
export class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor(baseURL: string = API_CONFIG.BASE_URL, timeout: number = API_CONFIG.TIMEOUT) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  async request<T = any>(
    endpoint: string,
    method: HTTP_METHODS = HTTP_METHODS.GET,
    data?: any,
    headers?: Record<string, string>
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      method,
      headers: {
        ...getHeaders(),
        ...headers,
      },
    };

    if (data && method !== HTTP_METHODS.GET) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, config);
      const result = await response.json();

      if (!response.ok) {
        throw new ApiError({
          message: result.message || 'An error occurred',
          status: response.status,
          errors: result.errors,
        });
      }

      return result;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError({
        message: 'Network error occurred',
        status: 0,
      });
    }
  }

  get<T = any>(endpoint: string, headers?: Record<string, string>) {
    return this.request<T>(endpoint, HTTP_METHODS.GET, undefined, headers);
  }

  post<T = any>(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request<T>(endpoint, HTTP_METHODS.POST, data, headers);
  }

  put<T = any>(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request<T>(endpoint, HTTP_METHODS.PUT, data, headers);
  }

  patch<T = any>(endpoint: string, data?: any, headers?: Record<string, string>) {
    return this.request<T>(endpoint, HTTP_METHODS.PATCH, data, headers);
  }

  delete<T = any>(endpoint: string, headers?: Record<string, string>) {
    return this.request<T>(endpoint, HTTP_METHODS.DELETE, undefined, headers);
  }
}

export const apiClient = new ApiClient();