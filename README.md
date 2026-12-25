# norux.me

## 배포 전 검증

`.node-version`에 지정된 Node.js와 `package.json`의 pnpm 버전을 사용합니다.
Cloudflare Workers Builds에서 `NODE_VERSION`을 따로 지정했다면 빌드 로그에서 같은 버전을 사용하는지 확인합니다.

```sh
pnpm install --frozen-lockfile
pnpm audit
pnpm test
pnpm typecheck
pnpm build:cloudflare
pnpm exec wrangler deploy --dry-run
pnpm exec wrangler dev --local --ip 127.0.0.1 --port 8787 --inspector-port 9238
```

빌드 로그에 Turbopack이 표시되고 `.open-next/worker.js`가 생성되는지 확인합니다.
로컬 Worker가 준비되면 다른 터미널에서 `pnpm test:smoke`를 실행합니다.
단위 테스트는 게시물 1~67번 전체를 검사합니다. HTTP 검사는 리다이렉트를 따라가지 않고
루트의 302, 게시물의 301, 쿼리 보존, 범위 밖 경로의 404 화면과 파비콘을 확인합니다.

## 운영 배포 확인

`main` 병합 커밋의 `Workers Builds: norux-me`가 성공했는지 확인한 뒤
`pnpm test:smoke https://norux.me`를 실행합니다.
실패하면 Cloudflare에서 해당 커밋의 배포 상태와 Worker 로그를 확인합니다.
운영 장애가 발생하면 직전 정상 Worker 버전으로 롤백하고 같은 검사를 반복합니다.

새 체크아웃에서 Wrangler가 바로 실행되면 `build.command`가 누락된 Worker를 빌드합니다.
기존 산출물이 있는 작업 폴더에서는 코드 변경 후 `pnpm build:cloudflare`를 다시 실행합니다.
운영 트래픽을 바꾸지 않고 미리보기 버전을 올릴 때는 `pnpm run upload`를 사용합니다.
