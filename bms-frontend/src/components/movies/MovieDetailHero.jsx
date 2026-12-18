const MovieDetailHero = ({ movie }) => {
  return (
    <section
      className="relative overflow-hidden bg-gray-950 text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(17, 24, 39, 0.98) 0%, rgba(17, 24, 39, 0.88) 42%, rgba(17, 24, 39, 0.45) 100%), url(${movie.backdrop})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="mx-auto grid max-w-screen-xl gap-8 px-4 py-10 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:py-14">
        <img
          src={movie.poster}
          alt={movie.title}
          className="mx-auto h-[300px] w-[210px] rounded-xl object-cover shadow-2xl ring-1 ring-white/20 sm:mx-0 sm:h-[330px] sm:w-[230px]"
        />

        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span key={genre} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                {genre}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold sm:text-5xl">{movie.title}</h1>
          <p className="mt-2 text-lg italic text-gray-200">{movie.tagline}</p>
          <p className="mt-5 max-w-2xl leading-7 text-gray-200">{movie.description}</p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-200">
            <span>⭐ {movie.rating}/10 ({movie.votes} votes)</span>
            <span>{movie.duration}</span>
            <span>{movie.certificate}</span>
            <span>{movie.language}</span>
            <span>Released {movie.releaseDateLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovieDetailHero;
