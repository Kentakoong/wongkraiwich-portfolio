import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

/** Pages in nav order, so a transition can slide the way you're going */
const order = ["/", "/projects", "/experiences", "/tools"];
const rank = (path = "/") => order.indexOf(path);

export function getRouter() {
  return createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    // Pages slide between each other (styles.css). Same-page changes, such as
    // a hash, don't animate.
    defaultViewTransition: {
      types: ({ fromLocation, toLocation, pathChanged }) =>
        pathChanged && [
          "page",
          rank(toLocation.pathname) < rank(fromLocation?.pathname)
            ? "back"
            : "forward",
        ],
    },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
