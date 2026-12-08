class ReviewModel {
  reviewId: number;
  ratingScore: number;
  reviewComment?: string;

  constructor(reviewId: number, ratingScore: number, reviewComment?: string) {
    this.reviewId = reviewId;
    this.ratingScore = ratingScore;
    this.reviewComment = reviewComment;
  }
}

export default ReviewModel;
