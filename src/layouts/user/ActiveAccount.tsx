import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { activateAccount } from "../../api/AccountAPI";

function ActiveAccount() {
  const { email: paramEmail, activeCode: paramCode } = useParams();
  const [searchParams] = useSearchParams();

  const initialEmail = paramEmail || searchParams.get("email") || "";
  const initialCode = paramCode || searchParams.get("activeCode") || "";

  const [email, setEmail] = useState<string>(initialEmail);
  const [activeCode, setActiveCode] = useState<string>(initialCode);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Chống gọi API 2 lần trong React StrictMode khi tự động kích hoạt từ link email
  const autoActivatedRef = useRef<boolean>(false);

  const performActivation = useCallback(
    async (targetEmail: string, targetCode: string) => {
      const trimmedEmail = targetEmail.trim();
      const trimmedCode = targetCode.trim();

      setErrorMessage("");
      setMessage("");

      if (!trimmedEmail) {
        setErrorMessage("Vui lòng nhập email đã đăng ký.");
        return;
      }

      if (!/^\d{6}$/.test(trimmedCode)) {
        setErrorMessage("Mã kích hoạt phải gồm đúng 6 chữ số.");
        return;
      }

      try {
        setIsLoading(true);
        const result = await activateAccount(trimmedEmail, trimmedCode);

        if (result.ok) {
          setIsActive(true);
          setMessage(result.message);
        } else {
          setIsActive(false);
          setErrorMessage(result.message);
        }
      } catch (err) {
        setIsActive(false);
        setErrorMessage(
          err instanceof Error
            ? `Không thể kết nối tới máy chủ: ${err.message}`
            : "Không thể kết nối tới máy chủ.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    setEmail(initialEmail);
    setActiveCode(initialCode);

    if (initialEmail && initialCode && !autoActivatedRef.current) {
      autoActivatedRef.current = true;
      performActivation(initialEmail, initialCode);
    }
  }, [initialEmail, initialCode, performActivation]);

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Chỉ cho nhập số và tối đa 6 chữ số
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
    setActiveCode(digitsOnly);
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await performActivation(email, activeCode);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <div
                  className={`d-inline-flex align-items-center justify-content-center rounded-circle mb-3 ${
                    isActive
                      ? "bg-success-subtle text-success"
                      : "bg-light text-success"
                  }`}
                  style={{ width: "64px", height: "64px", fontSize: "28px" }}
                >
                  <i
                    className={`fa-solid ${
                      isActive ? "fa-circle-check" : "fa-envelope-open-text"
                    }`}
                  ></i>
                </div>
                <h2 className="fw-bold text-success mb-1">
                  Kích hoạt tài khoản
                </h2>
                <p className="text-muted small mb-0">
                  {isActive
                    ? "Tài khoản của bạn đã sẵn sàng sử dụng"
                    : "Nhập mã kích hoạt 6 chữ số đã được gửi tới email của bạn"}
                </p>
              </div>

              {isLoading && (
                <div className="text-center py-4">
                  <div
                    className="spinner-border text-success mb-2"
                    role="status"
                  >
                    <span className="visually-hidden">Đang kích hoạt...</span>
                  </div>
                  <p className="text-muted small mb-0">
                    Đang xác thực mã kích hoạt...
                  </p>
                </div>
              )}

              {!isLoading && isActive && (
                <div className="text-center">
                  <div className="alert alert-success small" role="alert">
                    <i className="fa-solid fa-check me-2"></i>
                    {message || "Kích hoạt tài khoản thành công!"}
                  </div>
                  <div className="d-grid gap-2 mt-4">
                    <Link to="/login" className="btn btn-success py-2 fw-semibold">
                      Đăng nhập ngay
                    </Link>
                    <Link to="/" className="btn btn-outline-secondary py-2">
                      Về trang chủ
                    </Link>
                  </div>
                </div>
              )}

              {!isLoading && !isActive && (
                <>
                  {errorMessage && (
                    <div className="alert alert-danger small" role="alert">
                      <i className="fa-solid fa-triangle-exclamation me-2"></i>
                      {errorMessage}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label fw-semibold">
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        className="form-control"
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="activeCode"
                        className="form-label fw-semibold"
                      >
                        Mã kích hoạt (6 chữ số){" "}
                        <span className="text-danger">*</span>
                      </label>
                      <input
                        id="activeCode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        className="form-control form-control-lg text-center fw-bold font-monospace"
                        style={{ letterSpacing: "0.5rem" }}
                        placeholder="000000"
                        value={activeCode}
                        onChange={handleCodeChange}
                      />
                    </div>

                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-success py-2 fw-semibold"
                        disabled={activeCode.length !== 6 || !email.trim()}
                      >
                        Kích hoạt tài khoản
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActiveAccount;
