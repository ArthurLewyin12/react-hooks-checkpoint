import React from "react";
import { Star1 } from "iconsax-reactjs";

// Shows the rating with 5 stars: full stars for the rating, empty ones for the rest
function StarRating({ rating, size = 16 }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star1
          key={n}
          size={size}
          color={n <= rating ? "#A3261C" : "#B9B2A6"}
          variant={n <= rating ? "Bold" : "Linear"}
        />
      ))}
    </span>
  );
}

export default StarRating;
