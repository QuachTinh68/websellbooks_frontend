import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  checkEmailExists,
  checkUsernameExists,
  registerAccount,
} from "../../api/AccountAPI";

type GenderValue = "MALE" | "FEMALE" | "OTHER" | "";

function Register() {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [gender, setGender] = useState<GenderValue>("MALE");

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  // State lỗi cho từng thuộc tính
  const [errorUsername, setErrorUsername] = useState<string>("");
  const [errorEmail, setErrorEmail] = useState<string>("");
  const [errorLastName, setErrorLastName] = useState<string>("");
  const [errorFirstName, setErrorFirstName] = useState<string>("");
  const [errorPassword, setErrorPassword] = useState<string>("");
  const [errorConfirmPassword, setErrorConfirmPassword] = useState<string>("");
  const [errorGender, setErrorGender] = useState<string>("");

  const [submitMessage, setSubmitMessage] = useState<string>("");
  const [registeredEmail, setRegisteredEmail] = useState<string>("");
  const [submitError, setSubmitError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ===== Các hàm validate riêng cho từng trường =====
  const validateUsername = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Tên đăng nhập không được để trống.";
    }
    if (!/^[a-zA-Z0-9_]{4,30}$/.test(trimmed)) {
      return "Tên đăng nhập phải từ 4–30 ký tự, chỉ gồm chữ, số và dấu gạch dưới (_).";
    }
    return "";
  };

  const validateEmail = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Email không được để trống.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Email không đúng định dạng (ví dụ: example@gmail.com).";
    }
    return "";
  };

  const validateLastName = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Họ đệm không được để trống.";
    }
    if (trimmed.length > 100) {
      return "Họ đệm không được vượt quá 100 ký tự.";
    }
    return "";
  };

  const validateFirstName = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Tên không được để trống.";
    }
    if (trimmed.length > 100) {
      return "Tên không được vượt quá 100 ký tự.";
    }
    return "";
  };

  const validatePassword = (value: string): string => {
    if (!value) {
      return "Mật khẩu không được để trống.";
    }
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/.test(
        value,
      )
    ) {
      return "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.";
    }
    return "";
  };

  const validateConfirmPassword = (
    confirmVal: string,
    passVal: string,
  ): string => {
    if (!confirmVal) {
      return "Vui lòng nhập lại mật khẩu.";
    }
    if (confirmVal !== passVal) {
      return "Mật khẩu nhập lại không khớp.";
    }
    return "";
  };

  const validateGender = (value: GenderValue): string => {
    if (!value) {
      return "Vui lòng chọn giới tính.";
    }
    return "";
  };

  // ===== Các hàm onChange bắt lỗi trực tiếp theo từng thuộc tính =====
  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    setErrorUsername(validateUsername(value));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setErrorEmail(validateEmail(value));
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLastName(value);
    setErrorLastName(validateLastName(value));
  };

  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFirstName(value);
    setErrorFirstName(validateFirstName(value));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setErrorPassword(validatePassword(value));
    if (confirmPassword) {
      setErrorConfirmPassword(validateConfirmPassword(confirmPassword, value));
    }
  };

  const handleConfirmPasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;
    setConfirmPassword(value);
    setErrorConfirmPassword(validateConfirmPassword(value, password));
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as GenderValue;
    setGender(value);
    setErrorGender(validateGender(value));
  };

  const handleUsernameBlur = async () => {
    const localErr = validateUsername(username);
    if (localErr) {
      setErrorUsername(localErr);
      return;
    }
    try {
      const exists = await checkUsernameExists(username);
      if (exists) {
        setErrorUsername("Tên đăng nhập đã tồn tại.");
      }
    } catch {
      // Bỏ qua lỗi mạng khi kiểm tra nhanh; backend vẫn kiểm tra lại lúc submit
    }
  };

  const handleEmailBlur = async () => {
    const localErr = validateEmail(email);
    if (localErr) {
      setErrorEmail(localErr);
      return;
    }
    try {
      const exists = await checkEmailExists(email);
      if (exists) {
        setErrorEmail("Email đã tồn tại.");
      }
    } catch {
      // Bỏ qua lỗi mạng khi kiểm tra nhanh; backend vẫn kiểm tra lại lúc submit
    }
  };

  // ===== Submit form =====
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitMessage("");
    setSubmitError("");

    const uErr = validateUsername(username);
    const eErr = validateEmail(email);
    const lErr = validateLastName(lastName);
    const fErr = validateFirstName(firstName);
    const pErr = validatePassword(password);
    const cpErr = validateConfirmPassword(confirmPassword, password);
    const gErr = validateGender(gender);

    setErrorUsername(uErr);
    setErrorEmail(eErr);
    setErrorLastName(lErr);
    setErrorFirstName(fErr);
    setErrorPassword(pErr);
    setErrorConfirmPassword(cpErr);
    setErrorGender(gErr);

    const isFormValid =
      !uErr && !eErr && !lErr && !fErr && !pErr && !cpErr && !gErr;

    if (!isFormValid || !gender) {
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await registerAccount({
        username: username.trim(),
        email: email.trim(),
        lastName: lastName.trim(),
        firstName: firstName.trim(),
        password,
        gender,
      });

      if (!response.ok) {
        if (response.errors) {
          if (response.errors.username) setErrorUsername(response.errors.username);
          if (response.errors.email) setErrorEmail(response.errors.email);
          if (response.errors.lastName) setErrorLastName(response.errors.lastName);
          if (response.errors.firstName) setErrorFirstName(response.errors.firstName);
          if (response.errors.password) setErrorPassword(response.errors.password);
          if (response.errors.gender) setErrorGender(response.errors.gender);
        } else {
          setSubmitError(response.message);
        }
        return;
      }

      setSubmitMessage(
        `${response.message} Vui lòng kiểm tra email để lấy mã kích hoạt 6 chữ số.`,
      );
      setRegisteredEmail(email.trim());
      setUsername("");
      setEmail("");
      setLastName("");
      setFirstName("");
      setPassword("");
      setConfirmPassword("");
      setGender("MALE");
    } catch (err) {
      setSubmitError(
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
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-success mb-1">Đăng ký tài khoản</h2>
                <p className="text-muted small mb-0">
                  Tạo tài khoản mới để mua sắm và theo dõi đơn hàng của bạn
                </p>
              </div>

              {submitMessage && (
                <div className="alert alert-success small" role="alert">
                  <div className="mb-2">
                    <i className="fa-solid fa-circle-check me-2"></i>
                    {submitMessage}
                  </div>
                  {registeredEmail && (
                    <Link
                      to={`/active-account?email=${encodeURIComponent(registeredEmail)}`}
                      className="btn btn-sm btn-success"
                    >
                      Nhập mã kích hoạt 6 số
                    </Link>
                  )}
                </div>
              )}

              {submitError && (
                <div className="alert alert-danger small" role="alert">
                  <i className="fa-solid fa-triangle-exclamation me-2"></i>
                  {submitError}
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
                    value={username}
                    onChange={handleUsernameChange}
                    onBlur={handleUsernameBlur}
                  />
                  {errorUsername && (
                    <div className="invalid-feedback">{errorUsername}</div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`form-control ${errorEmail ? "is-invalid" : ""}`}
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                  />
                  {errorEmail && (
                    <div className="invalid-feedback">{errorEmail}</div>
                  )}
                </div>

                {/* Họ đệm & Tên */}
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label
                      htmlFor="lastName"
                      className="form-label fw-semibold"
                    >
                      Họ đệm <span className="text-danger">*</span>
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      className={`form-control ${errorLastName ? "is-invalid" : ""}`}
                      placeholder="Nguyễn Văn"
                      value={lastName}
                      onChange={handleLastNameChange}
                      onBlur={() =>
                        setErrorLastName(validateLastName(lastName))
                      }
                    />
                    {errorLastName && (
                      <div className="invalid-feedback">{errorLastName}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label
                      htmlFor="firstName"
                      className="form-label fw-semibold"
                    >
                      Tên <span className="text-danger">*</span>
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      className={`form-control ${errorFirstName ? "is-invalid" : ""}`}
                      placeholder="An"
                      value={firstName}
                      onChange={handleFirstNameChange}
                      onBlur={() =>
                        setErrorFirstName(validateFirstName(firstName))
                      }
                    />
                    {errorFirstName && (
                      <div className="invalid-feedback">{errorFirstName}</div>
                    )}
                  </div>
                </div>

                {/* Giới tính */}
                <div className="mb-3">
                  <label htmlFor="gender" className="form-label fw-semibold">
                    Giới tính <span className="text-danger">*</span>
                  </label>
                  <select
                    id="gender"
                    className={`form-select ${errorGender ? "is-invalid" : ""}`}
                    value={gender}
                    onChange={handleGenderChange}
                    onBlur={() => setErrorGender(validateGender(gender))}
                  >
                    <option value="">-- Chọn giới tính --</option>
                    <option value="MALE">Nam</option>
                    <option value="FEMALE">Nữ</option>
                    <option value="OTHER">Khác</option>
                  </select>
                  {errorGender && (
                    <div className="invalid-feedback">{errorGender}</div>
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

                {/* Nhập lại mật khẩu */}
                <div className="mb-4">
                  <label
                    htmlFor="confirmPassword"
                    className="form-label fw-semibold"
                  >
                    Nhập lại mật khẩu <span className="text-danger">*</span>
                  </label>
                  <div className="input-group has-validation">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      className={`form-control ${errorConfirmPassword ? "is-invalid" : ""}`}
                      placeholder="Nhập lại mật khẩu"
                      value={confirmPassword}
                      onChange={handleConfirmPasswordChange}
                      onBlur={() =>
                        setErrorConfirmPassword(
                          validateConfirmPassword(confirmPassword, password),
                        )
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword
                          ? "Ẩn mật khẩu xác nhận"
                          : "Hiện mật khẩu xác nhận"
                      }
                    >
                      <i
                        className={`fa-regular ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`}
                      ></i>
                    </button>
                    {errorConfirmPassword && (
                      <div className="invalid-feedback">
                        {errorConfirmPassword}
                      </div>
                    )}
                  </div>
                </div>

                {/* Nút đăng ký */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-success py-2 fw-semibold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Đang xử lý..." : "Đăng ký"}
                  </button>
                </div>

                <div className="text-center mt-3 small text-muted">
                  Đã có tài khoản?{" "}
                  <Link
                    to="/login"
                    className="text-success fw-semibold text-decoration-none"
                  >
                    Đăng nhập ngay
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
