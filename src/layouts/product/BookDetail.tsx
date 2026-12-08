import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BookModel from "../../models/BookModel";
import { getBookById } from "../../api/BookAPI";
import Loading from "./components/Loading";
import ErrorAlert from "./components/ErrorAlert";
import BookReviews from "./components/BookReviews";
import ProductImage from "./components/ProductImage";
import FormatNumber from "../utils/FormatNumber";

const BookDetail: React.FC = () => {
  const { bookId } = useParams();

  let bookIdNumber = 0;
  try {
    bookIdNumber = parseInt(bookId + "", 10);
    if (Number.isNaN(bookIdNumber)) {
      bookIdNumber = 0;
    }
  } catch {
    bookIdNumber = 0;
  }

  const [book, setBook] = useState<BookModel | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [quantityInput, setQuantityInput] = useState<string>("1");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setQuantity(1);
    setQuantityInput("1");

    if (bookIdNumber === 0) {
      setBook(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    getBookById(bookIdNumber)
      .then((bookData) => {
        setBook(bookData);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : String(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }, [bookIdNumber]);

  const handleIncreaseQuantity = () => {
    const maxStock = book?.stockQuantity ?? 1;
    if (quantity < maxStock) {
      const next = quantity + 1;
      setQuantity(next);
      setQuantityInput(String(next));
    }
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      const next = quantity - 1;
      setQuantity(next);
      setQuantityInput(String(next));
    }
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const maxStock = book?.stockQuantity ?? 1;

    // Cho phép xóa tạm thời để người dùng nhập số mới
    if (rawValue === "") {
      setQuantityInput("");
      return;
    }

    // Chỉ cho phép nhập chữ số nguyên dương (chặn chữ, số âm, số thập phân, ký tự đặc biệt)
    if (!/^\d+$/.test(rawValue)) {
      return;
    }

    const parsed = parseInt(rawValue, 10);
    if (parsed < 1) {
      setQuantity(1);
      setQuantityInput("1");
      return;
    }

    const clamped = Math.min(parsed, maxStock);
    setQuantity(clamped);
    setQuantityInput(String(clamped));
  };

  const handleQuantityBlur = () => {
    if (quantityInput === "") {
      setQuantity(1);
      setQuantityInput("1");
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorAlert error={error} />;
  }

  if (!book) {
    return (
      <div className="container my-5 text-center">
        <div className="py-5 bg-light rounded-3">
          <h4 className="fw-bold text-dark mb-2">Không tìm thấy sách</h4>
          <p className="text-muted mb-4">
            Cuốn sách bạn tìm không tồn tại hoặc đã bị gỡ khỏi hệ thống.
          </p>
          <Link to="/" className="btn btn-success px-4">
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const stock = book.stockQuantity ?? 0;
  const unitPrice = book.price ?? 0;
  const subtotal = unitPrice * quantity;

  return (
    <div className="container my-4">
      {/* Breadcrumb điều hướng */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/" className="text-success text-decoration-none">
              Trang chủ
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {book.bookTitle}
          </li>
        </ol>
      </nav>

      {/* Khối thông tin chính */}
      <div className="row g-4 bg-white p-3 p-md-4 rounded-3 shadow-sm">
        {/* Cột trái: Hình ảnh sách (col-md-5) */}
        <ProductImage bookId={bookIdNumber} />

        {/* Cột phải: Chi tiết & Mua hàng (col-md-7) */}
        <div className="col-md-7 d-flex flex-column">
          <h2 className="fw-bold text-dark mb-2">{book.bookTitle}</h2>

          <div className="d-flex align-items-center gap-3 text-muted small mb-3">
            <span>
              Tác giả:{" "}
              <strong className="text-dark">
                {book.authorName || "Đang cập nhật"}
              </strong>
            </span>
            <span>|</span>
            <span className="text-warning fw-semibold">
              <i className="fa-solid fa-star me-1"></i>
              {(book.averageRating ?? 0).toFixed(1)} / 5
            </span>
          </div>

          {/* Giá bán */}
          <div className="bg-light rounded-3 p-3 mb-3">
            <div className="d-flex align-items-baseline gap-3">
              <span className="fs-3 fw-bold text-success">
                ${FormatNumber(unitPrice)}
              </span>
              {book.originalPrice !== undefined &&
                book.originalPrice > unitPrice && (
                  <span className="text-muted text-decoration-line-through">
                    ${FormatNumber(book.originalPrice)}
                  </span>
                )}
            </div>
          </div>

          {/* Tình trạng kho */}
          <div className="mb-3">
            <span className="text-muted small me-2">Tình trạng:</span>
            {stock > 0 ? (
              <span className="badge bg-success-subtle text-success">
                Còn hàng ({stock} cuốn)
              </span>
            ) : (
              <span className="badge bg-danger-subtle text-danger">
                Hết hàng
              </span>
            )}
          </div>

          {/* Chọn số lượng & Tạm tính */}
          {stock > 0 && (
            <div className="mb-4">
              <div className="d-flex align-items-center gap-3 mb-2">
                <span className="text-muted small">Số lượng:</span>
                <div
                  className="input-group input-group-sm"
                  style={{ width: "120px" }}
                >
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={handleDecreaseQuantity}
                    disabled={quantity <= 1}
                  >
                    <i className="fa-solid fa-minus"></i>
                  </button>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="form-control text-center bg-white"
                    value={quantityInput}
                    onChange={handleQuantityChange}
                    onBlur={handleQuantityBlur}
                    aria-label="Số lượng sách"
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={handleIncreaseQuantity}
                    disabled={quantity >= stock}
                  >
                    <i className="fa-solid fa-plus"></i>
                  </button>
                </div>
              </div>
              <div className="small text-muted">
                Tạm tính:{" "}
                <strong className="text-success fs-6">
                  ${FormatNumber(subtotal)}
                </strong>
              </div>
            </div>
          )}

          {/* Nút hành động */}
          <div className="d-flex gap-3 mt-auto pt-2">
            <button
              type="button"
              className="btn btn-outline-success px-4 py-2"
              disabled={stock === 0}
            // onClick={handleAddToCard}
            >
              <i className="fa-solid fa-cart-plus me-2"></i>
              Thêm vào giỏ hàng
            </button>
            <button
              type="button"
              className="btn btn-success px-4 py-2"
              disabled={stock === 0}
            // onClick={handleBuyNow}
            >
              Mua ngay
            </button>
          </div>
        </div>
      </div>

      {/* Khối mô tả sách */}
      <div className="bg-white p-3 p-md-4 rounded-3 shadow-sm mt-4">
        <h5 className="fw-bold text-dark mb-3">Mô tả sản phẩm</h5>
        <p
          className="text-muted mb-0"
          style={{ whiteSpace: "pre-line", lineHeight: 1.7 }}
        >
          {book.bookDescription || "Chưa có mô tả cho cuốn sách này."}
        </p>
      </div>

      {/* Khối đánh giá & bình luận */}
      <BookReviews bookId={book.bookId} averageRating={book.averageRating} />
    </div>
  );
};

export default BookDetail;
