import { Language } from '../i18n/translations';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
  /** Language of the verification email. */
  language?: Language;
}

/** The signed-in user, as the API returns it. */
export interface UserInfo {
  name: string;
  email: string;
  emailConfirmed: boolean;
  /** A throwaway demo account, deleted after a day. */
  isDemo?: boolean;
}

/** What the server can do: email is off until it has a sender configured. */
export interface ServerFeatures {
  email: boolean;
}
