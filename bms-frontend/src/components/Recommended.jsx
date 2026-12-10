import { movies } from "../utils/constants";

const Recommended = () => {
  return (
    <section className="bg-gray-50 py-8" aria-labelledby="recommended-heading">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="recommended-heading" className="text-2xl font-semibold text-gray-900">
            Recommended Movies
          </h2>
          <button
            type="button"
            className="text-sm font-medium text-pink-600 transition hover:text-pink-700"
          >
            See all
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <article key={movie.id} className="overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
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
                <p className="mt-1 truncate text-sm text-gray-500" title={movie.genre}>
                  {movie.genre.replaceAll("/", ", ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recommended;
