import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * 사용자 테이블 예시
 * 실제 프로젝트에 맞게 수정하세요.
 */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

/**
 * 고객사 테이블
 * IT 에이전시가 관리하는 고객사(클라이언트) 정보를 저장합니다.
 */
export const clients = pgTable("clients", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),           // 고객사명
  contactName: text("contact_name"),       // 담당자 이름
  contactEmail: text("contact_email"),     // 담당자 이메일
  contactPhone: text("contact_phone"),     // 담당자 전화번호
  notes: text("notes"),                   // 비고
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;
