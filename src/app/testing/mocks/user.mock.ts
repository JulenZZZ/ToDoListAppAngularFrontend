import { LoginRequest, RegisterRequest } from '../../models/auth';

export const MOCK_USER = {
  id: 'user-1',
  name: 'Ana García',
  email: 'ana@example.com'
};

export const MOCK_LOGIN: LoginRequest = {
  email: MOCK_USER.email,
  password: 'Secret1!'
};

export const MOCK_REGISTER: RegisterRequest = {
  ...MOCK_LOGIN,
  name: MOCK_USER.name
};

/**
 * Builds an unsigned JWT for MOCK_USER whose `exp` is `secondsFromNow` away.
 * The payload is UTF-8 encoded like a real token, so names with accents work.
 */
export function fakeToken(secondsFromNow: number): string {
  const encode = (value: object) => {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    return btoa(String.fromCharCode(...bytes)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  };
  const exp = Math.floor(Date.now() / 1000) + secondsFromNow;
  const payload = { sub: MOCK_USER.id, email: MOCK_USER.email, name: MOCK_USER.name, exp };
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(payload)}.signature`;
}
