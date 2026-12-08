import React, { ChangeEvent, KeyboardEvent, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

interface NavbarProps {
  keyword: string;
  setKeyword: (keyword: string) => void;
}

function getUsernameFromToken(token: string | null): string | null {
  if (!token) return null;
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return null;
    const base64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return typeof payload?.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

const Navbar: React.FC<NavbarProps> = ({ keyword, setKeyword }) => {
  const [tempKeyword, setTempKeyword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const syncAuthState = () => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    setLoggedInUser(getUsernameFromToken(token));
  };

  useEffect(() => {
    syncAuthState();
  }, [location.pathname]);

  useEffect(() => {
    window.addEventListener("authChange", syncAuthState);
    window.addEventListener("storage", syncAuthState);
    return () => {
      window.removeEventListener("authChange", syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    setLoggedInUser(null);
    window.dispatchEvent(new Event("authChange"));
    navigate("/login");
  };

  // Hàm xử lý khi người dùng submit form tìm kiếm

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTempKeyword(e.target.value); // Đổi thành setTempKeyword nếu bạn dùng cách 2
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSearch = () => {
    // Gọi hàm setKeyword để cập nhật từ khóa tìm kiếm
    setKeyword(tempKeyword);
  };

  return (
    // Thanh điều hướng nền tối, có đổ bóng nhẹ (shadow-sm) và padding trên dưới (py-2)
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-2">
      <div className="container">
        {/* 1. Logo và tên thương hiệu (bên trái) */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          to="/"
        >
          <i className="fa-solid fa-book-open text-success"></i>
          <span>Bookstore</span>
        </Link>

        {/* 2. Cụm Icon tiện ích + Nút Đăng nhập + Nút Menu mobile */}
        {/* order-lg-last: đẩy cụm này ra ngoài cùng bên phải khi ở màn hình lớn (desktop) */}
        <div className="d-flex align-items-center gap-3 order-lg-last">
          {/* Nút Giỏ hàng kèm huy hiệu (badge) hiển thị số lượng sản phẩm */}
          <a
            href="#"
            className="text-light position-relative text-decoration-none"
            title="Cart"
          >
            <i className="fa-solid fa-cart-shopping fs-5"></i>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success"
              style={{ fontSize: "0.65rem" }}
            >
              0
            </span>
          </a>

          {/* Nút Đăng nhập / Tài khoản người dùng */}
          {loggedInUser ? (
            <div className="dropdown">
              <button
                className="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center gap-2"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="fa-solid fa-user text-success"></i>
                <span>{loggedInUser}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end">
                <li>
                  <button
                    type="button"
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    <i className="fa-solid fa-right-from-bracket me-2"></i>
                    Đăng xuất
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Link
                to="/login"
                className="btn btn-success btn-sm d-flex align-items-center gap-1 px-3"
              >
                <i className="fa-solid fa-right-to-bracket"></i>
                <span>Đăng nhập</span>
              </Link>
              <Link
                to="/register"
                className="btn btn-outline-light btn-sm d-none d-sm-inline-flex align-items-center px-3"
              >
                Đăng ký
              </Link>
            </div>
          )}

          {/* Nút 3 gạch (Hamburger menu) - chỉ hiển thị trên màn hình nhỏ (mobile/tablet) */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* 3. Khu vực nội dung có thể thu gọn trên mobile (Menu chính + Thanh tìm kiếm) */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Danh sách các liên kết điều hướng chính */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            {/* Trang chủ */}
            <li className="nav-item">
              <NavLink className="nav-link active" aria-current="page" to="/">
                Home
              </NavLink>
            </li>

            {/* Menu thả xuống: Danh mục sách */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </a>
              {/* dropdown-menu-dark: đồng bộ nền tối với Navbar */}
              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <a className="dropdown-item" href="/1">
                    Category 1
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/2">
                    Category 2
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/3">
                    Category 3
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/4">
                    Category 4
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories Link
              </Link>
              {/* dropdown-menu-dark: đồng bộ nền tối với Navbar */}
              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <Link className="dropdown-item" to="/1">
                    Category 1
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/2">
                    Category 2
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/3">
                    Category 3
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/4">
                    Category 4
                  </Link>
                </li>
              </ul>
            </li>

            {/* Menu thả xuống: Quy định bán hàng */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Sale Policies
              </a>
              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <a className="dropdown-item" href="#">
                    Policy 1
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Policy 2
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Policy 3
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Policy 4
                  </a>
                </li>
              </ul>
            </li>

            {/* Liên hệ */}
            <li className="nav-item">
              <a className="nav-link" href="#">
                Contact
              </a>
            </li>
          </ul>

          {/* 4. Form tìm kiếm (gộp ô nhập và nút kính lúp bằng input-group) */}
          <div className="d-flex me-lg-4 my-2 my-lg-0" role="search">
            <div className="input-group input-group-sm">
              <input
                className="form-control bg-light border-0"
                type="search"
                placeholder="Search books..."
                aria-label="Search"
                value={tempKeyword}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
              />
              <button
                className="btn btn-success"
                type="submit"
                aria-label="Search"
                onClick={handleSearch}
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
