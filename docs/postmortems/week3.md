가장 큰 레이어: node_module 폴더 복사

개선안: 이건 필요하니까 어쩔수 없어 보인다.

## 회고 요약
- 성과: 멀티 스테이지 전환, distroless 런타임 적용, 비루트 실행 확인, 이미지 크기/레이어 비교 완료
- 잘 된 점: 빌드/런타임 베이스 정합성 이해, HEALTHCHECK exec 형식 적용, nonroot 권한 처리 감각 확보
- 문제/이슈: 헬스체크 URL 누락으로 실패, distroless에서 sh 부재, ENTRYPOINT 중복 주의 필요
- 개선점: 디버그용 이미지 별도 유지, COPY --chown 원칙화, 태그/digest 고정 습관화
- 다음 단계: 4주차 Compose로 web+db(+cache) 스택 구성
