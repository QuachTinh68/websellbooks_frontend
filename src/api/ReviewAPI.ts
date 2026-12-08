import ReviewModel from "../models/ReviewModel";
import { my_request } from "./Request";

export async function getAllReviewsByBookId(
  bookId: number,
): Promise<ReviewModel[]> {
  const result: ReviewModel[] = [];
  const path: string = `http://localhost:8080/books/${bookId}/reviews`;

  const response = await my_request(path);
  const responseData = response?._embedded?.reviews ?? [];

  for (const key in responseData) {
    result.push({
      reviewId: responseData[key].reviewId,
      ratingScore: responseData[key].ratingScore,
      reviewComment: responseData[key].reviewComment,
    });
  }

  return result;
}
