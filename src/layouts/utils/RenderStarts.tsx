const renderStars = (score: number) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (score >= i) {
      stars.push(<i key={i} className="fa-solid fa-star text-warning"></i>);
    } else if (score >= i - 0.5) {
      stars.push(
        <i key={i} className="fa-solid fa-star-half-stroke text-warning"></i>,
      );
    } else {
      stars.push(<i key={i} className="fa-regular fa-star text-warning"></i>);
    }
  }
  return stars;
};

export default renderStars;
