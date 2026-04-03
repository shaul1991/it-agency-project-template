import { describe, it, expect } from "vitest";
import type {
  ClientRecord,
  CreateClientInput,
  UpdateClientInput,
} from "@/types";

/**
 * 고객사 타입 및 입력 유효성 검증 단위 테스트
 *
 * 참고: API Route Handler는 Next.js 런타임 환경에 의존하므로
 * 여기서는 타입 계약과 입력 유효성 검사 순수 로직을 테스트합니다.
 */

// POST /api/clients 요청 본문 유효성 검사 로직 (route.ts와 동일한 규칙)
function validateCreateInput(
  body: unknown
): { valid: true; input: CreateClientInput } | { valid: false; error: string } {
  if (
    !body ||
    typeof body !== "object" ||
    !("name" in body) ||
    typeof (body as Record<string, unknown>).name !== "string" ||
    !(body as Record<string, unknown>).name
  ) {
    return { valid: false, error: "고객사명(name)은 필수 항목입니다." };
  }
  return { valid: true, input: body as CreateClientInput };
}

// PATCH /api/clients/[id] 요청 본문 유효성 검사 로직
function validateUpdateInput(
  body: unknown
): { valid: true; input: UpdateClientInput } | { valid: false; error: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "요청 본문이 유효하지 않습니다." };
  }
  const input = body as UpdateClientInput;
  if (Object.keys(input).length === 0) {
    return { valid: false, error: "수정할 항목이 없습니다." };
  }
  if ("name" in input && (!input.name || typeof input.name !== "string")) {
    return { valid: false, error: "고객사명(name)은 빈 값일 수 없습니다." };
  }
  return { valid: true, input };
}

describe("고객사 생성 입력 유효성 검사", () => {
  it("name이 있으면 유효해야 한다", () => {
    const result = validateCreateInput({ name: "테스트 고객사" });
    expect(result.valid).toBe(true);
  });

  it("name과 선택 필드가 모두 있으면 유효해야 한다", () => {
    const result = validateCreateInput({
      name: "테스트 고객사",
      contactName: "홍길동",
      contactEmail: "hong@example.com",
      contactPhone: "010-1234-5678",
      notes: "VIP 고객사",
    });
    expect(result.valid).toBe(true);
  });

  it("name이 없으면 유효하지 않아야 한다", () => {
    const result = validateCreateInput({ contactName: "홍길동" });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error).toBe("고객사명(name)은 필수 항목입니다.");
    }
  });

  it("name이 빈 문자열이면 유효하지 않아야 한다", () => {
    const result = validateCreateInput({ name: "" });
    expect(result.valid).toBe(false);
  });

  it("null이 전달되면 유효하지 않아야 한다", () => {
    const result = validateCreateInput(null);
    expect(result.valid).toBe(false);
  });

  it("문자열이 전달되면 유효하지 않아야 한다", () => {
    const result = validateCreateInput("잘못된 입력");
    expect(result.valid).toBe(false);
  });
});

describe("고객사 수정 입력 유효성 검사", () => {
  it("name만 있으면 유효해야 한다", () => {
    const result = validateUpdateInput({ name: "수정된 고객사명" });
    expect(result.valid).toBe(true);
  });

  it("선택 필드만 있어도 유효해야 한다", () => {
    const result = validateUpdateInput({ contactName: "김철수" });
    expect(result.valid).toBe(true);
  });

  it("여러 필드가 있으면 유효해야 한다", () => {
    const result = validateUpdateInput({
      name: "수정된 고객사",
      contactEmail: "new@example.com",
    });
    expect(result.valid).toBe(true);
  });

  it("빈 객체이면 유효하지 않아야 한다", () => {
    const result = validateUpdateInput({});
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error).toBe("수정할 항목이 없습니다.");
    }
  });

  it("name이 빈 문자열이면 유효하지 않아야 한다", () => {
    const result = validateUpdateInput({ name: "" });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error).toBe("고객사명(name)은 빈 값일 수 없습니다.");
    }
  });

  it("null이 전달되면 유효하지 않아야 한다", () => {
    const result = validateUpdateInput(null);
    expect(result.valid).toBe(false);
  });
});

describe("ClientRecord 타입 구조 검증", () => {
  it("필수 필드를 모두 갖춘 ClientRecord를 만들 수 있어야 한다", () => {
    const record: ClientRecord = {
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "테스트 고객사",
      contactName: null,
      contactEmail: null,
      contactPhone: null,
      notes: null,
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    };

    expect(record.id).toBe("550e8400-e29b-41d4-a716-446655440000");
    expect(record.name).toBe("테스트 고객사");
    expect(record.contactName).toBeNull();
    expect(record.createdAt).toBeInstanceOf(Date);
    expect(record.updatedAt).toBeInstanceOf(Date);
  });

  it("모든 선택 필드가 채워진 ClientRecord를 만들 수 있어야 한다", () => {
    const record: ClientRecord = {
      id: "550e8400-e29b-41d4-a716-446655440001",
      name: "풀 필드 고객사",
      contactName: "이영희",
      contactEmail: "lee@example.com",
      contactPhone: "02-9876-5432",
      notes: "중요 고객사",
      createdAt: new Date("2026-01-01T00:00:00.000Z"),
      updatedAt: new Date("2026-01-02T00:00:00.000Z"),
    };

    expect(record.contactName).toBe("이영희");
    expect(record.contactEmail).toBe("lee@example.com");
    expect(record.contactPhone).toBe("02-9876-5432");
    expect(record.notes).toBe("중요 고객사");
  });
});
