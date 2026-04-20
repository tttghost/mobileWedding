import { z } from "zod";
import { publicProcedure, router } from "@/server/trpc";
import { db } from "@/server/db";
import { weddings } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export const weddingRouter = router({
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const wedding = await db.query.weddings.findFirst({
        where: eq(weddings.slug, input.slug),
        with: {
          accounts: true,
          photos: {
            orderBy: (photos, { asc }) => [asc(photos.order)],
          },
          rsvps: true,
        },
      });

      if (!wedding) {
        throw new Error("Wedding not found");
      }

      return wedding;
    }),

  create: publicProcedure
    .input(
      z.object({
        groomName: z.string().min(1),
        brideName: z.string().min(1),
        slug: z.string().min(1),
        weddingDate: z.date(),
        venueName: z.string().min(1),
        venueAddress: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      const result = await db
        .insert(weddings)
        .values({
          ...input,
          userId: "test", // Replace with actual user ID from Clerk
        })
        .returning();

      return result[0];
    }),
});
