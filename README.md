# whattheyeb.github.io

개발자 포트폴리오 겸 블로그. GitHub Pages가 Jekyll로 빌드한다. `main` 브랜치에 push하면 1~2분 뒤 https://whattheyeb.github.io 에 반영된다.

## 수정할 곳

| 바꿀 내용 | 파일 |
| --- | --- |
| 이름, 연락처, 홈 화면 한 줄 정보, 상단 공지 | `_config.yml` |
| 홈 화면 소개 글, Contact 문구 | `index.html` |
| 글 | `_posts/YYYY-MM-DD-영문-슬러그.md` |
| 프로젝트 | `_projects/영문-슬러그.md` |
| 색, 글꼴, 레이아웃 | `assets/css/main.css` |

## 글 추가

`_posts/2026-12-08-my-post.md` 형식으로 파일을 만든다. 파일 이름의 날짜가 글 날짜가 되고, 영문 부분이 주소가 된다 (`/blog/2026/12/08/my-post/`).

```markdown
---
title: 제목
tags: [태그1, 태그2]
---

내용을 작성해주세요.
```

태그에는 공백을 넣지 않는다. Blog 페이지의 태그 필터가 공백을 기준으로 태그를 나눈다.

## 프로젝트 추가

`_projects/my-project.md` 파일을 만든다. 주소는 `/projects/my-project/`가 된다.

```markdown
---
title: 프로젝트 제목
summary: 카드에 나올 한 줄 설명
group: 카테고리 1      # 같은 값끼리 묶인다
order: 1               # 작을수록 앞
featured: true         # 홈 화면에 노출
new: false             # NEW! 배지
year: 2026
window: my-project.app # 카드 타이틀바 이름
pattern: dots          # dots, grid, stripe, check, wave, plain
icon: "[▤]"            # 썸네일 가운데 글자
thumb: /assets/img/projects/my-project.png  # 있으면 무늬 대신 이미지
tags: [React, TypeScript]
repo: https://github.com/...   # 비우면 버튼 숨김
demo: https://...              # 비우면 버튼 숨김
---

본문
```

`archive: true`를 넣으면 카드 대신 Archive 목록에만 나온다.

## 로컬에서 미리 보기

Ruby가 설치돼 있어야 한다.

```bash
bundle install
bundle exec jekyll serve
# http://localhost:4000
```

`Artifacts/`에는 처음 디자인 초안(HTML)이 있고, 사이트 빌드에서는 제외된다.
