import assert from "node:assert/strict";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:8787");
const query = "?tag=a&tag=b&next=%2Fposts%2F1";

async function check(path, status, location = null, method = "GET") {
  const response = await fetch(new URL(path, origin), {
    method,
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  const body = await response.text();
  const label = `${method} ${path}`;
  assert.equal(response.status, status, label);
  assert.equal(response.headers.get("location"), location, label);
  if (status === 404) assert.match(body, /페이지를 찾을 수 없어요/, label);
  console.log(label, status, location ?? "");
}

await check("/", 302, "https://dev.norux.me/");
await check(`/${query}`, 302, `https://dev.norux.me/${query}`);
for (const id of [1, 34, 67]) {
  await check(`/${id}${query}`, 301, `https://dev.norux.me/posts/${id}${query}`);
}
await check("/67", 301, "https://dev.norux.me/posts/67", "HEAD");
for (const path of ["/0", "/01", "/68", "/about", "/1/comments"]) {
  await check(path, 404);
}
await check("/favicon.svg", 200);
