# 5주차 포스트모템 (레지스트리/태그/다이제스트)

## 핵심 성과
- Docker Hub에 이미지 push/pull 완료
- 고정 태그(semver) + 가변 태그(main/latest) 운용 흐름 확인
- digest 기반 pull로 동일 이미지 재현 확인
- RepoDigests 출력 및 필터링 방법 정리

## 잘 된 점
- 태그 전략(semver + sha + main) 패턴을 실제로 적용
- 태그가 가리키는 digest 동일/변경 여부를 직접 검증
- digest가 레지스트리 기준이라는 점을 이해

## 문제/이슈 및 해결
- digest pull 시 `sample-node-app@sha256...`로 실패
  - 원인: 네임스페이스 없는 RepoDigest 사용(로컬 태그 우선)
  - 해결: `minoha/sample-node-app@sha256...` 형태로 사용
- RepoDigests가 기대와 다르게 나옴
  - 해결: 전체 RepoDigests 출력 후 필요한 항목 필터링

## 학습 포인트 정리
- 태그는 포인터, digest는 콘텐츠 해시(불변 식별자)
- 가변 태그는 최신 상태를 가리키고, 고정 태그는 재현성을 보장
- 멀티아키텍처에서는 Index Digest vs Manifest Digest가 다름

## 남은 리스크/주의점
- 로컬 빌드 이미지는 RepoDigests가 없어 digest pull 불가
- private repo는 docker login 필요
- 가변 태그만 쓰면 롤백/재현이 어려움

## 다음 단계 제안
- 6주차: CI에서 빌드/테스트/푸시 자동화 + 캐시 적용
