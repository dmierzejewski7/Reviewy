function StarRating({ mode, value=0, max=5, onChange }) {  
  return (
    <div className="bg-blue-100/70 rounded-md w-fit m-2 text-3xl" >
      {[...Array(max)].map((_, i) => {
        const ratingValue = i + 1;
        const isActive = ratingValue <= value;
          return(
            <span
              key={ratingValue}
              onClick={() => mode == "edit" && onChange(ratingValue)}
              style={{
                cursor: onChange ? "pointer" : "default",
                color: isActive ? "gold" : "gray",
              }}
            >
              ★
            </span>
          )
      })}
    </div>
  );
}

export default StarRating;
