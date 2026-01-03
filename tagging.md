# Image Tagging Strategy

## 목적
- 이미지 버전 식별, 배포 추적성, 롤백 용이성 확보

## 기본 규칙
- 모든 이미지는 최소 2개의 태그를 가진다:
  - 불변 태그: `vMAJOR.MINOR.PATCH` (예: `v1.2.3`)
  - 가변 태그: `latest` 또는 `main`

## 권장 추가 태그
- 커밋 기반 추적 태그:
  - `sha-<short>` (예: `sha-abc1234`)
- 프리릴리즈/환경 태그(필요 시):
  - `rc-1`, `dev`, `staging`

## 빌드/배포 흐름 예시
- PR/브랜치: `sha-<short>`만 푸시
- main 머지: `vX.Y.Z` + `latest` 푸시

## 이름 규칙
- Docker Hub: `<username>/<image>:<tag>`
- 예시: `myname/sample-node-app:v0.1.0`

## 주의사항
- `latest`는 가변이므로 운영 배포에는 digest 또는 버전 태그 사용
- 태그 재사용은 금지(이미 배포된 버전은 불변 유지)
- 롤백은 이전 `vX.Y.Z` 태그 또는 digest로 수행
