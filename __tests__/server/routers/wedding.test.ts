import { describe, it, expect, beforeEach, vi } from "vitest";
import { weddingRouter } from "@/server/routers/wedding";
import { db } from "@/server/db";
import { weddings } from "@/server/db/schema";

vi.mock("@/server/db", () => ({
  db: {
    query: {
      weddings: {
        findFirst: vi.fn(),
      },
    },
    insert: vi.fn(),
  },
}));

describe("Wedding Router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should create a wedding", async () => {
    const mockWedding = {
      id: "test-id",
      slug: "test-slug",
      userId: "test-user",
      groomName: "신랑",
      brideName: "신부",
      weddingDate: new Date("2026-06-15"),
      venueName: "테스트홀",
      venueAddress: "서울시 강남구",
      groomParents: null,
      brideParents: null,
      venueHall: null,
      greetingText: null,
      coverImageUrl: null,
      lat: null,
      lng: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(db.insert).mockReturnValue({
      values: vi.fn().mockReturnValue({
        returning: vi.fn().mockResolvedValue([mockWedding]),
      }),
    } as any);

    const result = await weddingRouter
      .createCaller({})
      .create.mutate({
        slug: "test-slug",
        groomName: "신랑",
        brideName: "신부",
        weddingDate: new Date("2026-06-15"),
        venueName: "테스트홀",
        venueAddress: "서울시 강남구",
      });

    expect(result).toBeDefined();
  });
});
