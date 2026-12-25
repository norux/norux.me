import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";

import { middleware } from "./middleware";

test("temporarily redirects the root with or without a query", () => {
  for (const query of ["", "?from=profile", "?tag=a&tag=b&next=%2Fposts%2F1"]) {
    const response = middleware(new NextRequest(`https://norux.me/${query}`));

    assert.equal(response.status, 302);
    assert.equal(response.headers.get("location"), `https://dev.norux.me/${query}`);
  }
});

test("permanently redirects every migrated post path", () => {
  for (let postId = 1; postId <= 67; postId++) {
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
  for (const pathname of ["/0", "/01", "/068", "/68", "/-1", "/about", "/1/comments"]) {
    const response = middleware(new NextRequest(`https://norux.me${pathname}`));

    assert.equal(response.headers.get("x-middleware-next"), "1");
    assert.equal(response.headers.get("location"), null);
  }
});
