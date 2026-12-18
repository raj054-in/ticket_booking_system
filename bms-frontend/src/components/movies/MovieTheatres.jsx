import MovieShowtimes from "./MovieShowtimes";

const MovieTheatres = ({ theatres, selectedShowtimeId, onSelectShowtime }) => {
  return (
    <section aria-labelledby="theatres-heading">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="theatres-heading" className="text-xl font-semibold text-gray-900">
          Theatres and showtimes
        </h2>
        <span className="text-sm text-gray-500">{theatres.length} theatres</span>
      </div>

      {theatres.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-600">
          No showtimes are available for this date.
        </p>
      ) : (
        <div className="space-y-4">
          {theatres.map((theatre) => (
          <article key={theatre.id} className="rounded-xl bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-semibold text-gray-900">{theatre.name}</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {[theatre.location, theatre.city].filter(Boolean).join(", ")}
                </p>
              </div>
            </div>

            <MovieShowtimes
              theatre={theatre}
              selectedShowtimeId={selectedShowtimeId}
              onSelectShowtime={onSelectShowtime}
            />
          </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieTheatres;
