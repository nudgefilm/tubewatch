/**
 * 서비스 종료(2026-12-30)에 따른 신규 가입·신규 결제 차단 설정.
 * 서버(API)와 클라이언트(UI)가 같은 값을 참조한다.
 * 기존 회원의 로그인·기존 서비스 이용, 기존 결제의 확인·취소·환불은 차단 대상이 아니다.
 */

export const SERVICE_SHUTDOWN_DATE_LABEL = "2026년 12월 30일";

/** 신규 구독·크레딧 구매·컨설팅 결제 차단 */
export const NEW_PAYMENT_BLOCKED = true;

export const PAYMENT_CLOSED_MESSAGE = `TubeWatch는 ${SERVICE_SHUTDOWN_DATE_LABEL}부로 서비스를 종료하여 신규 결제 및 구독, 크레딧 구매를 받지 않습니다.`;

/** 서버 응답 에러 코드 */
export const SERVICE_CLOSED_CODE = "SERVICE_CLOSED";
