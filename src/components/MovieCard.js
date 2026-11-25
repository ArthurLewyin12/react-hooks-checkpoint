import React, { useState } from "react";
import StarRating from "./StarRating";

function MovieCard({ title, year, description, posterURL, rating }) {
  // if the poster can't be loaded (wrong URL), we show the title instead
  const [posterFailed, setPosterFailed] = useState(false);

  return (
    <article className="movie-card">
      <div className="poster">
        {posterURL && !posterFailed ? (
          <img src={posterURL} alt={`Poster of ${title}`} loading="lazy" onError={() => setPosterFailed(true)} />
        ) : (
          <div className="poster-missing">
            <span>{title}</span>
          </div>
        )}
      </div>
      <div className="movie-info">
        <h2 className="movie-title">
          {title} {year && <span className="movie-year">({year})</span>}
        </h2>
        <StarRating rating={rating} />
        <p className="movie-description">{description}</p>
      </div>
    </article>
  );
}

export default MovieCard;
