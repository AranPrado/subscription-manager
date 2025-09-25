export interface JwtPayload {
  sub: string; // sempre id do usuário
  email: string;
  role: string;
  name?: string;
  permissions?: string[];
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    role: string;
    name?: string;
  };
}
