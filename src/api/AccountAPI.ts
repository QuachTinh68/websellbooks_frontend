const ACCOUNT_BASE_URL = "http://localhost:8080/account";

export interface RegisterRequest {
  username: string;
  email: string;
  lastName: string;
  firstName: string;
  password: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  phoneNumber?: string;
}

export interface RegisterUserData {
  userId: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  phoneNumber?: string;
}

export interface RegisterResponse {
  ok: boolean;
  status: number;
  message: string;
  data?: RegisterUserData;
  errors?: Record<string, string>;
}

export async function checkUsernameExists(username: string): Promise<boolean> {
  const response = await fetch(
    `${ACCOUNT_BASE_URL}/check-username?username=${encodeURIComponent(username.trim())}`,
  );
  if (!response.ok) {
    return false;
  }
  const data = await response.json();
  return Boolean(data?.exists);
}

export async function checkEmailExists(email: string): Promise<boolean> {
  const response = await fetch(
    `${ACCOUNT_BASE_URL}/check-email?email=${encodeURIComponent(email.trim())}`,
  );
  if (!response.ok) {
    return false;
  }
  const data = await response.json();
  return Boolean(data?.exists);
}

export async function registerAccount(
  payload: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await fetch(`${ACCOUNT_BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let body: {
    status?: number;
    message?: string;
    data?: RegisterUserData;
    errors?: Record<string, string>;
  } = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }

  return {
    ok: response.ok,
    status: body.status ?? response.status,
    message:
      body.message ||
      (response.ok
        ? "Đăng ký tài khoản thành công!"
        : "Đăng ký thất bại. Vui lòng thử lại."),
    data: body.data,
    errors: body.errors,
  };
}

export interface ActivateAccountResponse {
  ok: boolean;
  status: number;
  message: string;
}

export async function activateAccount(
  email: string,
  activeCode: string,
): Promise<ActivateAccountResponse> {
  const url = `${ACCOUNT_BASE_URL}/activate?email=${encodeURIComponent(email.trim())}&activeCode=${encodeURIComponent(activeCode.trim())}`;
  const response = await fetch(url, { method: "GET" });

  let body: { status?: number; message?: string } = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }

  return {
    ok: response.ok,
    status: body.status ?? response.status,
    message:
      body.message ||
      (response.ok
        ? "Kích hoạt tài khoản thành công!"
        : "Kích hoạt tài khoản thất bại."),
  };
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  ok: boolean;
  status: number;
  message: string;
  jwtToken?: string;
}

export async function loginAccount(
  payload: LoginRequest,
): Promise<LoginResponse> {
  const response = await fetch(`${ACCOUNT_BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let body: {
    status?: number;
    message?: string;
    data?: { jwtToken?: string };
    jwtToken?: string;
  } = {};
  try {
    body = await response.json();
  } catch {
    body = {};
  }

  return {
    ok: response.ok,
    status: body.status ?? response.status,
    message:
      body.message ||
      (response.ok
        ? "Đăng nhập thành công!"
        : "Tên đăng nhập hoặc mật khẩu không chính xác."),
    jwtToken: body.data?.jwtToken ?? body.jwtToken,
  };
}
