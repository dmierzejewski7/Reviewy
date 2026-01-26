function StarRating({ value = 0, onChange, max = 5 }) {
  return (
    <div>
      {[...Array(max)].map((_, i) => {
        const ratingValue = i + 1;
        const isActive = ratingValue <= value;

        return (
          <span
            key={ratingValue}
            onClick={() => onChange && onChange(ratingValue)}
            style={{
              cursor: onChange ? "pointer" : "default",
              fontSize: "24px",
              color: isActive ? "gold" : "gray",
            }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default StarRating;
