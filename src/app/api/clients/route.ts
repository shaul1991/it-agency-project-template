import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { clients } from "@/lib/db/schema";
import type { ApiResponse, ClientRecord, CreateClientInput } from "@/types";

/**
 * GET /api/clients
 * 고객사 목록을 조회합니다.
 */
export async function GET(): Promise<NextResponse<ApiResponse<ClientRecord[]>>> {
  try {
    const allClients = await db.select().from(clients).orderBy(clients.createdAt);
    return NextResponse.json({ success: true, data: allClients });
  } catch (error) {
    console.error("고객사 목록 조회 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

/**
 * POST /api/clients
 * 새로운 고객사를 생성합니다.
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<ClientRecord>>> {
  try {
    const body: unknown = await request.json();

    // 필수 필드 검증
    if (
      !body ||
      typeof body !== "object" ||
      !("name" in body) ||
      typeof (body as Record<string, unknown>).name !== "string" ||
      !(body as Record<string, unknown>).name
    ) {
      return NextResponse.json(
        { success: false, error: "고객사명(name)은 필수 항목입니다." },
        { status: 400 }
      );
    }

    const input = body as CreateClientInput;

    const [created] = await db
      .insert(clients)
      .values({
        name: input.name,
        contactName: input.contactName ?? null,
        contactEmail: input.contactEmail ?? null,
        contactPhone: input.contactPhone ?? null,
        notes: input.notes ?? null,
      })
      .returning();

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("고객사 생성 실패:", error);
    return NextResponse.json(
      { success: false, error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
