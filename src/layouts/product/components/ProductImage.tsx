import React, { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import ImageModel from "../../../models/ImageModel";
import { getAllImagesByBookId } from "../../../api/ImageAPI";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";
import defaultBookImage from "../../../images/public/default_image/image.png";
import "react-responsive-carousel/lib/styles/carousel.min.css";
 // requires a loader
interface ProductImageProps {
  bookId: number;
}

const ProductImage: React.FC<ProductImageProps> = ({ bookId }) => {
  const [images, setImages] = useState<ImageModel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getAllImagesByBookId(bookId)
      .then((imageData) => {
        setImages(imageData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      });
  }, [bookId]);

  if (loading) {
    return (
      <div className="col-md-5">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="col-md-5">
        <ErrorAlert error={error} />
      </div>
    );
  }

  // Ưu tiên đưa ảnh icon lên đầu danh sách slide
  const sortedImages = [...images].sort(
    (a, b) => Number(Boolean(b.isIconImage)) - Number(Boolean(a.isIconImage)),
  );

  const imageSources =
    sortedImages.length > 0
      ? sortedImages.map(
          (img) => img.imageUrl || img.imageData || defaultBookImage,
        )
      : [defaultBookImage];

  return (
    <div className="col-md-5">
      <div className="bg-light rounded-3 p-3">
        <Carousel
          showArrows={imageSources.length > 1}
          showIndicators={imageSources.length > 1}
          showThumbs={imageSources.length > 1}
          showStatus={false}
          infiniteLoop={imageSources.length > 1}
          thumbWidth={64}
          renderThumbs={() =>
            imageSources.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Thumbnail ${index + 1}`}
                style={{
                  height: "64px",
                  width: "100%",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = defaultBookImage;
                }}
              />
            ))
          }
        >
          {imageSources.map((src, index) => (
            <div
              key={index}
              className="d-flex align-items-center justify-content-center"
              style={{ height: "380px" }}
            >
              <img
                src={src}
                alt={`Book image ${index + 1}`}
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  width: "auto",
                  height: "100%",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = defaultBookImage;
                }}
              />
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default ProductImage;
