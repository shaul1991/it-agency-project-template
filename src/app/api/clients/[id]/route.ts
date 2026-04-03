import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { clients } from "@/lib/db/schema";
import type { ApiResponse, ClientRecord, UpdateClientInput } from "@/types";

type RouteParams = { params: Promise<{ id: string }> };

/**
 * GET /api/clients/[id]
 * 특정 고객사를 단건 조회합니다.
 */
export async function GET(
  _request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<ClientRecord>>> {
  try {
    const { id } = await params;

    const [client] = await db
      .select()
      .from(clients)
      .where(eq(clients.id, id))
      .limit(1);

    if (!client) {
      return NextResponse.json(
        { success: false, error: "고객사를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: client });
  } catch (error) {
    console.error("고객사 단건 조회 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/clients/[id]
 * 특정 고객사 정보를 수정합니다.
 */
export async function PATCH(
  request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<ClientRecord>>> {
  try {
    const { id } = await params;
    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "요청 본문이 유효하지 않습니다." },
        { status: 400 }
      );
    }

    const input = body as UpdateClientInput;

    // 수정할 필드가 없으면 오류 반환
    if (Object.keys(input).length === 0) {
      return NextResponse.json(
        { success: false, error: "수정할 항목이 없습니다." },
        { status: 400 }
      );
    }

    // name이 빈 문자열인 경우 검증
    if ("name" in input && (!input.name || typeof input.name !== "string")) {
      return NextResponse.json(
        { success: false, error: "고객사명(name)은 빈 값일 수 없습니다." },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(clients)
      .set(input)
      .where(eq(clients.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "고객사를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("고객사 수정 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/clients/[id]
 * 특정 고객사를 삭제합니다.
 */
export async function DELETE(
  _request: NextRequest,
  { params }: RouteParams
): Promise<NextResponse<ApiResponse<{ id: string }>>> {
  try {
    const { id } = await params;

    const [deleted] = await db
      .delete(clients)
      .where(eq(clients.id, id))
      .returning({ id: clients.id });

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "고객사를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: { id: deleted.id } });
  } catch (error) {
    console.error("고객사 삭제 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
