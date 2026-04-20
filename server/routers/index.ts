import { router } from "@/server/trpc";
import { weddingRouter } from "./wedding";

export const appRouter = router({
  wedding: weddingRouter,
});

export type AppRouter = typeof appRouter;
