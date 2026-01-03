# 4주차 포스트모템 (Docker Compose)

## 핵심 성과
- Compose로 web + db + redis 스택 기동
- depends_on + healthcheck로 서비스 기동 순서 제어
- 볼륨으로 DB 데이터 영속성 확인
- .env로 시크릿 분리 및 공유 템플릿 구성
- /db, /cache 엔드포인트로 실제 연결 확인

## 잘 된 점
- compose.yaml로 서비스 구성과 네트워크 개념 정착
- 환경변수 치환과 .env 자동 로딩 흐름 이해
- Redis/DB 헬스체크 분리 이해(CMD vs CMD-SHELL)

## 문제/이슈 및 해결
- compose 파일 지정 옵션(-f) 위치 혼동
  - 해결: docker compose -f <file> <command> 순서로 사용
- Dockerfile 변경 후 재빌드 누락으로 엔드포인트 반영 안 됨
  - 해결: docker compose up -d --build로 재빌드/재기동

## 학습 포인트 정리
- Compose는 다중 컨테이너 앱을 선언형으로 관리
- 서비스 이름이 내부 DNS 이름으로 동작
- 볼륨은 경로에 마운트되어 데이터가 유지됨
- .env는 변수 치환용이며 environment/env_file로 컨테이너에 전달

## 남은 리스크/주의점
- 호스트 포트 충돌 가능(8080/5432/6379)
- 시크릿은 .env에 두되 Git에 포함하지 않기

## 다음 단계 제안
- 5주차: 레지스트리 push/pull 및 태그 전략 수립
- Compose 고도화: override 분리, 볼륨 백업/복구
