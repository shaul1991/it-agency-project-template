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

/**
 * 고객사 관련 타입 정의
 */

// 고객사 레코드 타입 (DB에서 조회된 형태)
export type ClientRecord = {
  id: string;
  name: string;
  contactName: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

// 고객사 생성 입력 타입
export type CreateClientInput = {
  name: string;
  contactName?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  notes?: string | null;
};

// 고객사 수정 입력 타입 (모든 필드 선택적)
export type UpdateClientInput = {
  name?: string;
  contactName?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  notes?: string | null;
};
