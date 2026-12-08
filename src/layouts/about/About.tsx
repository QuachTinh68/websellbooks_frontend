import React from "react";
import { Link } from "react-router-dom";

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Banner giới thiệu */}
      <section className="py-5 bg-light border-bottom">
        <div className="container py-3 text-center">
          <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill mb-3">
            Về chúng tôi
          </span>
          <h1 className="display-6 fw-bold text-dark mb-3">
            Lan tỏa tri thức qua từng trang sách
          </h1>
          <p
            className="lead text-muted mx-auto mb-4"
            style={{ maxWidth: "650px" }}
          >
            Chúng tôi cung cấp những đầu sách chọn lọc về công nghệ, kinh tế, kỹ
            năng sống và văn học với trải nghiệm mua sắm trực tuyến đơn giản,
            nhanh chóng.
          </p>
          <Link to="/" className="btn btn-success px-4 py-2">
            Khám phá tủ sách
          </Link>
        </div>
      </section>

      {/* Giá trị cốt lõi */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3">
                <div className="card-body">
                  <div className="text-success fs-3 mb-3">
                    <i className="fa-solid fa-book-open"></i>
                  </div>
                  <h5 className="card-title fw-bold">
                    Sách bản quyền chọn lọc
                  </h5>
                  <p className="card-text text-muted small">
                    100% sách chính hãng từ các nhà xuất bản uy tín trong và
                    ngoài nước, cập nhật liên tục mỗi tuần.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3">
                <div className="card-body">
                  <div className="text-success fs-3 mb-3">
                    <i className="fa-solid fa-truck-fast"></i>
                  </div>
                  <h5 className="card-title fw-bold">Giao hàng nhanh chóng</h5>
                  <p className="card-text text-muted small">
                    Đóng gói chống sốc cẩn thận và giao hàng tận nơi trên toàn
                    quốc chỉ từ 1 – 3 ngày làm việc.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-3">
                <div className="card-body">
                  <div className="text-success fs-3 mb-3">
                    <i className="fa-solid fa-headset"></i>
                  </div>
                  <h5 className="card-title fw-bold">Hỗ trợ tận tâm</h5>
                  <p className="card-text text-muted small">
                    Chính sách đổi trả miễn phí trong 7 ngày nếu sách có lỗi in
                    ấn hoặc hư hỏng trong quá trình vận chuyển.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Câu chuyện & Thống kê */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80"
                alt="Không gian đọc sách"
                className="img-fluid rounded-3 shadow-sm"
              />
            </div>
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">
                Hành trình xây dựng cộng đồng đọc
              </h2>
              <p className="text-muted mb-4">
                Bắt đầu từ niềm đam mê chia sẻ những cuốn sách hay đến đúng
                người đọc, hệ thống của chúng tôi giúp bạn dễ dàng tìm kiếm,
                theo dõi đơn hàng và lưu giữ danh sách yêu thích mọi lúc mọi
                nơi.
              </p>
              <div className="row text-center g-3 pt-2">
                <div className="col-4">
                  <h4 className="fw-bold text-success mb-0">5,000+</h4>
                  <small className="text-muted">Đầu sách</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold text-success mb-0">12,000+</h4>
                  <small className="text-muted">Độc giả</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold text-success mb-0">99%</h4>
                  <small className="text-muted">Hài lòng</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
