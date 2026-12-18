export const toMoviePresentation = (movie) => {
  const languages = Array.isArray(movie.languages)
    ? movie.languages
    : movie.languages
      ? [movie.languages]
      : [];
  const genres = Array.isArray(movie.genres)
    ? movie.genres
    : typeof movie.genre === "string"
      ? movie.genre.split("/").filter(Boolean)
      : [];
  const releaseDate = new Date(movie.releaseDate);
  const hasReleaseDate = !Number.isNaN(releaseDate.getTime());
  const poster = movie.posterUrl || movie.poster || movie.img || "";

  return {
    ...movie,
    id: String(movie._id || movie.id),
    img: poster,
    poster,
    backdrop: movie.backdropUrl || poster,
    genres,
    genre: genres.join("/"),
    languages: languages.join(", "),
    language: languages.join(", ") || "Not specified",
    age: movie.certification || movie.certificate || "Not rated",
    certificate: movie.certification || movie.certificate || "Not rated",
    votes: Number(movie.votes || 0).toLocaleString(),
    releaseDateLabel: hasReleaseDate
      ? releaseDate.toLocaleDateString(undefined, { dateStyle: "medium" })
      : "Not announced",
    releaseDateTimestamp: hasReleaseDate ? releaseDate.getTime() : null,
    formats: Array.isArray(movie.formats) && movie.formats.length > 0
      ? movie.formats
      : ["2D"],
  };
};

export const getUpcomingShowDates = (count = 7) => {
  const today = new Date();

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + index,
    );
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return {
      id: `${day}-${month}-${year}`,
      day:
        index === 0
          ? "Today"
          : date.toLocaleDateString(undefined, { weekday: "short" }),
      date: day,
      month: date.toLocaleDateString(undefined, { month: "short" }),
    };
  });
};
