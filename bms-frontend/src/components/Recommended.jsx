import { Link } from "react-router-dom";
import { useTopMovies } from "../hooks/bookingApi";
import { toMoviePresentation } from "../utils/moviePresentation";

const Recommended = () => {
  const { data: responseMovies = [], isLoading, isError, error, refetch } = useTopMovies();
  const movies = responseMovies.map(toMoviePresentation);

  return (
    <section className="bg-gray-50 py-8" aria-labelledby="recommended-heading">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="recommended-heading" className="text-2xl font-semibold text-gray-900">
            Top Rated Movies
          </h2>
          <Link
            to="/movies"
            className="text-sm font-medium text-pink-600 transition hover:text-pink-700"
          >
            See all
          </Link>
        </div>

        {isLoading ? (
          <p role="status" className="rounded-lg bg-white p-6 text-sm text-gray-600">
            Loading top rated movies...
          </p>
        ) : isError ? (
          <div role="alert" className="rounded-lg bg-white p-6 text-sm text-red-700">
            <p>{error.message || "Unable to load top rated movies."}</p>
            <button type="button" onClick={() => refetch()} className="mt-3 font-medium underline">
              Try again
            </button>
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <Link
                key={movie.id}
                to={`/movies/${movie.id}`}
                className="overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative">
                  <img
                    src={movie.img}
                    alt={movie.title}
                    className="h-[260px] w-full object-cover sm:h-[300px]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/80 px-2 py-1 text-sm text-white">
                    <span>⭐ {movie.rating}/10</span>
                    <span>{movie.votes} Votes</span>
                  </div>
                </div>
                <div className="px-3 py-2">
                  <h3 className="truncate text-base font-semibold text-gray-900" title={movie.title}>
                    {movie.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-gray-500">
                    {movie.languages}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-lg bg-white p-6 text-sm text-gray-600">
            No movies are available yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default Recommended;
