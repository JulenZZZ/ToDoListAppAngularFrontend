import { LoginRequest, RegisterRequest, UserInfo } from '../../models/auth';

/** Owner id of the mock tasks. */
export const MOCK_USER_ID = 'user-1';

export const MOCK_USER: UserInfo = {
  name: 'Ana García',
  email: 'ana@example.com',
  emailConfirmed: false
};

export const MOCK_LOGIN: LoginRequest = {
  email: MOCK_USER.email,
  password: 'Secret1!'
};

export const MOCK_REGISTER: RegisterRequest = {
  ...MOCK_LOGIN,
  name: MOCK_USER.name
};
