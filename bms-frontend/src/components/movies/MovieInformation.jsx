const MovieInformation = ({ movie }) => {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm" aria-labelledby="movie-info-heading">
      <h2 id="movie-info-heading" className="text-xl font-semibold text-gray-900">
        About the movie
      </h2>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-gray-500">Director</dt>
          <dd className="mt-1 font-medium text-gray-900">{movie.director}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Language</dt>
          <dd className="mt-1 font-medium text-gray-900">{movie.language}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Cast</dt>
          <dd className="mt-1 font-medium text-gray-900">{movie.cast.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Available formats</dt>
          <dd className="mt-1 font-medium text-gray-900">{movie.formats.join(", ")}</dd>
        </div>
      </dl>
    </section>
  );
};

export default MovieInformation;
