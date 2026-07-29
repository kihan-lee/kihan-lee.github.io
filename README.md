# kihan-lee.github.io

개인 홈페이지와 블로그. https://kihan-lee.github.io

Astro로 만들었고, 글은 Obsidian vault에서 `publish: true`가 붙은 노트를
`scripts/sync-vault.mjs`가 `src/content/blog`로 동기화한다.
`VAULT_PATH`는 `.env.local`에 설정한다.

```sh
npm install
npm run dev      # localhost:4321
npm run build    # dist/ 생성 (sync-vault 선행 실행)
```

main에 푸시하면 GitHub Actions(deploy.yaml)가 빌드해서 배포한다.

## 구조

- 폰트: NanumSquare ac 셀프호스팅(`public/fonts/*.woff2`, 라틴 + 한글 서브셋).
  원본 TTF를 fonttools(pyftsubset)로 변환했다.
- 스타일: `src/styles/global.css` 단일 파일, CSS 커스텀 프로퍼티 기반
  라이트/다크 테마(수동 토글 + 시스템 설정 폴백).
- 콘텐츠: `src/content.config.ts`의 blog/projects 컬렉션.
- 부가 페이지: RSS(`/rss.xml`), sitemap, robots.txt, 404, 태그별 목록(`/tags/<tag>/`).
- `astro build --force`를 쓰는 이유: 콘텐츠 레이어 캐시가 삭제된 글을
  반영하지 못해 vault에서 내린 글이 로컬 빌드에 남는 문제가 있다.
