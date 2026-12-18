import { Link } from "react-router-dom";

const MoviesCard = ({ movie, isComingSoon }) => {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <img
          src={movie.img}
          alt={movie.title}
          className="h-[300px] w-full object-cover sm:h-[340px]"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/80 px-3 py-2 text-xs text-white">
          <span>⭐ {movie.rating}/10</span>
          <span>{movie.votes} votes</span>
        </div>
        {movie.promoted && (
          <span className="absolute left-3 top-3 rounded bg-pink-600 px-2 py-1 text-xs font-semibold text-white">
            Promoted
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="truncate text-base font-semibold text-gray-900" title={movie.title}>
          {movie.title}
        </h3>
        {movie.genre ? (
          <p className="mt-1 truncate text-sm text-gray-500" title={movie.genre}>
            {movie.genre.replaceAll("/", ", ")}
          </p>
        ) : null}
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-gray-500">
          <span className="truncate" title={movie.languages}>
            {movie.languages}
          </span>
          <span className="shrink-0 rounded bg-gray-100 px-1.5 py-1 font-medium">
            {movie.age}
          </span>
        </div>
        <Link
          to={`/movies/${movie.id}`}
          className="mt-4 block w-full rounded-md bg-pink-500 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-pink-600"
        >
          {isComingSoon ? "Coming soon" : "View showtimes"}
        </Link>
      </div>
    </article>
  );
};

export default MoviesCard;
