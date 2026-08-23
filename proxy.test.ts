import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";

import { middleware } from "./middleware";

test("temporarily redirects the root and preserves its query", () => {
  const response = middleware(new NextRequest("https://norux.me/?from=profile"));

  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "https://dev.norux.me/?from=profile");
});

test("permanently redirects every migrated post path", () => {
  for (const postId of [1, 34, 67]) {
    const response = middleware(
      new NextRequest(`https://norux.me/${postId}?utm_source=legacy`),
    );

    assert.equal(response.status, 301);
    assert.equal(
      response.headers.get("location"),
      `https://dev.norux.me/posts/${postId}?utm_source=legacy`,
    );
  }
});

test("does not redirect paths outside the migrated post range", () => {
  for (const pathname of ["/0", "/01", "/68", "/about", "/1/comments"]) {
    const response = middleware(new NextRequest(`https://norux.me${pathname}`));

    assert.equal(response.headers.get("x-middleware-next"), "1");
    assert.equal(response.headers.get("location"), null);
  }
});
