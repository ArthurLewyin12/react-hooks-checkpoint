import React from "react";
import { SearchNormal1, Star1 } from "iconsax-reactjs";

// Filter by title (text) and by rating (minimum number of stars)
function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <div className="filter">
      <label className="search">
        <SearchNormal1 size={18} color="#6F685D" variant="Linear" />
        <input
          type="text"
          placeholder="Search by title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </label>

      <div className="rating-filter" role="group" aria-label="Minimum rating">
        <span className="rating-label">Rating</span>
        <button className={rating === 0 ? "chip active" : "chip"} onClick={() => onRatingChange(0)}>
          All
        </button>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} className={rating === n ? "chip active" : "chip"} onClick={() => onRatingChange(n)}>
            {n}
            <Star1 size={14} color="currentColor" variant="Bold" />
            {n < 5 && "+"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filter;
