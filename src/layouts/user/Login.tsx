import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAccount } from "../../api/AccountAPI";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const [errorUsername, setErrorUsername] = useState<string>("");
  const [errorPassword, setErrorPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const validateUsername = (value: string): string => {
    if (!value.trim()) {
      return "Vui lòng nhập tên đăng nhập.";
    }
    return "";
  };

  const validatePassword = (value: string): string => {
    if (!value) {
      return "Vui lòng nhập mật khẩu.";
    }
    return "";
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    setErrorUsername(validateUsername(value));
    if (error) setError("");
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setErrorPassword(validatePassword(value));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const uErr = validateUsername(username);
    const pErr = validatePassword(password);
    setErrorUsername(uErr);
    setErrorPassword(pErr);

    if (uErr || pErr) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await loginAccount({
        username: username.trim(),
        password,
      });

      if (!response.ok || !response.jwtToken) {
        setError(response.message);
        return;
      }

      if (rememberMe) {
        localStorage.setItem("token", response.jwtToken);
        sessionStorage.removeItem("token");
      } else {
        sessionStorage.setItem("token", response.jwtToken);
        localStorage.removeItem("token");
      }

      window.dispatchEvent(new Event("authChange"));
      navigate("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? `Không thể kết nối tới máy chủ: ${err.message}`
          : "Không thể kết nối tới máy chủ.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success mb-3"
                  style={{ width: "60px", height: "60px", fontSize: "24px" }}
                >
                  <i className="fa-solid fa-right-to-bracket"></i>
                </div>
                <h2 className="fw-bold text-success mb-1">Đăng nhập</h2>
                <p className="text-muted small mb-0">
                  Chào mừng bạn quay trở lại với SellBook Store
                </p>
              </div>

              {error && (
                <div className="alert alert-danger small" role="alert">
                  <i className="fa-solid fa-triangle-exclamation me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Tên đăng nhập */}
                <div className="mb-3">
                  <label htmlFor="username" className="form-label fw-semibold">
                    Tên đăng nhập <span className="text-danger">*</span>
                  </label>
                  <input
                    id="username"
                    type="text"
                    className={`form-control ${errorUsername ? "is-invalid" : ""}`}
                    placeholder="Nhập tên đăng nhập"
                    autoComplete="username"
                    value={username}
                    onChange={handleUsernameChange}
                    onBlur={() => setErrorUsername(validateUsername(username))}
                  />
                  {errorUsername && (
                    <div className="invalid-feedback">{errorUsername}</div>
                  )}
                </div>

                {/* Mật khẩu */}
                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Mật khẩu <span className="text-danger">*</span>
                  </label>
                  <div className="input-group has-validation">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      className={`form-control ${errorPassword ? "is-invalid" : ""}`}
                      placeholder="Nhập mật khẩu"
                      autoComplete="current-password"
                      value={password}
                      onChange={handlePasswordChange}
                      onBlur={() =>
                        setErrorPassword(validatePassword(password))
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      <i
                        className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                      ></i>
                    </button>
                    {errorPassword && (
                      <div className="invalid-feedback">{errorPassword}</div>
                    )}
                  </div>
                </div>

                {/* Ghi nhớ đăng nhập & Kích hoạt tài khoản */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input
                      id="rememberMe"
                      type="checkbox"
                      className="form-check-input"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label
                      htmlFor="rememberMe"
                      className="form-check-label small text-muted"
                    >
                      Ghi nhớ đăng nhập
                    </label>
                  </div>
                  <Link
                    to="/active-account"
                    className="small text-success text-decoration-none"
                  >
                    Kích hoạt tài khoản
                  </Link>
                </div>

                {/* Nút đăng nhập */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-success py-2 fw-semibold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
                  </button>
                </div>

                <div className="text-center mt-3 small text-muted">
                  Chưa có tài khoản?{" "}
                  <Link
                    to="/register"
                    className="text-success fw-semibold text-decoration-none"
                  >
                    Đăng ký ngay
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
