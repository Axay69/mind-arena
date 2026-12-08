export interface UserSession {
  id: string;
  username: string;
  isGuest: boolean;
  token: string;
}

export interface AuthResponse {
  user: UserSession;
}
