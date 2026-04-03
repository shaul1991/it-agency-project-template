/**
 * 공통 타입 정의
 */

// API 응답 래퍼 타입
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// 페이지네이션 타입
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
