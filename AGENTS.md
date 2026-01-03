# 에이전트 핸드오프: dockerFromScratch

## 목적
다음 Codex 세션이 맥락 손실 없이 이어가도록 빠르게 인수인계 정보를 제공합니다.

## 환경
- OS: Windows 10
- Shell: PowerShell
- Docker: Docker Desktop (WSL2 권장)
- Workspace: D:\study\ai_dev\dockerFromScratch

## 목표 (6주 트랙)
- Dockerfile로 앱 컨테이너화 (빌드/실행/환경변수/헬스체크)
- 멀티 스테이지 빌드로 최적화 (크기/보안/빌드시간)
- Docker Compose로 로컬 스택 구성 (웹 + DB + 캐시)
- 레지스트리 push/pull 및 태그 전략 적용 (semver + commit SHA)
- CI에서 빌드 캐시/테스트/이미지 업로드
- 시크릿/최소권한 등 기본 보안 습관 (non-root 등)

## 학습 계획
- 학습 계획 문서는 LEARNING_PLAN.md에 정리되어 있음.
- 학습 관련 안내/실습/과제 제안은 LEARNING_PLAN.md를 우선 기준으로 삼아 진행.

## 저장소 상태
- Docker 테스트용 Node 샘플 앱 추가:
  - sample-node-app/server.js: 0.0.0.0:3000에서 /health 제공하는 HTTP 서버
  - sample-node-app/package.json: start 스크립트만, 의존성 없음
  - sample-node-app/Dockerfile: node:20-alpine 기반, server.js + package.json 복사
  - sample-node-app/.dockerignore
  - sample-node-app/README.md: 빌드/실행 명령

## 빠른 명령
- 이미지 빌드:
  - cd sample-node-app
  - docker build -t sample-node-app .
- 컨테이너 실행:
  - docker run --rm -p 3000:3000 sample-node-app
  - http://localhost:3000 또는 /health 확인

## 세션 메모
- 로컬에 이미지가 없으면 docker run이 Docker Hub에서 pull함.
- --rm은 컨테이너 종료 후 삭제하며, 이미지는 남음.
- EXPOSE는 메타데이터이며 실제 포트 매핑은 -p host:container로 수행.
- 컨테이너 이름 DNS 해석은 user-defined 네트워크에서만 기본 동작.
- hello-world는 /hello 바이너리만 포함(쉘 없음); docker image inspect 또는 docker export로 확인.

## 다음 단계 제안
- 1주차: 기본 명령(run/exec/logs/inspect/volumes) 연습
- 2주차: Dockerfile 캐시 최적화 및 .dockerignore 튜닝
- 선택: Compose 스택 구성 (web + postgres + redis)
