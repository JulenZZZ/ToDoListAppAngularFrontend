export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
}

export interface LoginResponse {
  token: string;
}

export interface UserInfo {
  name: string;
  email: string;
  expiresAt: Date | null;
}
