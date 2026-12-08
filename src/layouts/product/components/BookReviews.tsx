import React, { useEffect, useState } from "react";
import ReviewModel from "../../../models/ReviewModel";
import { getAllReviewsByBookId } from "../../../api/ReviewAPI";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";
import renderStars from "../../utils/RenderStarts";

interface BookReviewsProps {
  bookId: number;
  averageRating?: number;
}

const BookReviews: React.FC<BookReviewsProps> = ({ bookId, averageRating }) => {
  const [reviews, setReviews] = useState<ReviewModel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getAllReviewsByBookId(bookId)
      .then((reviewList) => {
        setReviews(reviewList);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      });
  }, [bookId]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorAlert error={error} />;
  }

  const computedAverage =
    averageRating ??
    (reviews.length > 0
      ? reviews.reduce((sum, item) => sum + item.ratingScore, 0) /
        reviews.length
      : 0);

  return (
    <div className="bg-white p-3 p-md-4 rounded-3 shadow-sm mt-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
        <h5 className="fw-bold text-dark mb-0">
          Đánh giá & Bình luận ({reviews.length})
        </h5>
        <div className="d-flex align-items-center gap-2">
          <span className="d-flex gap-1">{renderStars(computedAverage)}</span>
          <span className="fw-semibold text-dark">
            {computedAverage.toFixed(1)} / 5
          </span>
        </div>
      </div>

      {reviews.length === 0 ? (
        <p className="text-muted mb-0">
          Chưa có đánh giá nào cho cuốn sách này.
        </p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {reviews.map((review) => (
            <div
              key={review.reviewId}
              className="p-3 bg-light rounded-3 border border-light-subtle"
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center gap-2">
                  <span className="d-flex gap-1">
                    {renderStars(review.ratingScore)}
                  </span>
                  <span className="small fw-semibold text-dark">
                    {review.ratingScore.toFixed(1)} / 5
                  </span>
                </div>
                <span className="small text-muted">
                  Đánh giá #{review.reviewId}
                </span>
              </div>
              <p
                className="text-dark mb-0"
                style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
              >
                {review.reviewComment || "Không có nội dung nhận xét."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookReviews;
