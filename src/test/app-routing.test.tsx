import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/posts", "/posts/hello-world", "/posts/migrate-whatsapp-from-android-to-ios"])(
    "removes the requested article route %s",
    (path) => {
      const router = createRouter({ routeTree });
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).toBe(rootRouteId);
    },
  );
});
