/**
 * 서비스 종료(2026-12-30)에 따른 신규 가입·신규 결제 차단 설정.
 * 서버(API/콜백)와 클라이언트(UI)가 같은 값을 참조한다.
 * 기존 회원의 로그인·기존 서비스 이용, 기존 결제의 확인·취소·환불은 차단 대상이 아니다.
 */

export const SERVICE_SHUTDOWN_DATE_LABEL = "2026년 12월 30일";

/** 신규 회원가입(신규 계정 생성) 차단 */
export const NEW_SIGNUP_BLOCKED = true;

/** 신규 구독·크레딧 구매·컨설팅 결제 차단 */
export const NEW_PAYMENT_BLOCKED = true;

export const SIGNUP_CLOSED_MESSAGE = `TubeWatch는 ${SERVICE_SHUTDOWN_DATE_LABEL}부로 서비스를 종료하여 신규 회원가입을 받지 않습니다. 기존 회원만 로그인할 수 있습니다.`;

export const PAYMENT_CLOSED_MESSAGE = `TubeWatch는 ${SERVICE_SHUTDOWN_DATE_LABEL}부로 서비스를 종료하여 신규 결제 및 구독, 크레딧 구매를 받지 않습니다.`;

/** 서버 응답 에러 코드 */
export const SERVICE_CLOSED_CODE = "SERVICE_CLOSED";

/**
 * OAuth 콜백에서 "방금 생성된 신규 계정"인지 판단한다.
 * 신규 가입 직후 콜백 시점의 created_at은 현재와 수 초 이내다.
 */
export const NEW_ACCOUNT_WINDOW_MS = 5 * 60 * 1000;

export function isJustCreatedAccount(createdAt: string | null | undefined): boolean {
  if (!createdAt) return false;
  const t = new Date(createdAt).getTime();
  if (Number.isNaN(t)) return false;
  return Date.now() - t < NEW_ACCOUNT_WINDOW_MS;
}
