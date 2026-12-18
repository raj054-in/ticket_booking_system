const MovieShowtimes = ({ theatre, selectedShowtimeId, onSelectShowtime }) => {
  return (
    <div className="mt-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-gray-800">Showtimes</h4>
        <span className="text-xs text-gray-500">{theatre.formats.join(" · ")}</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {theatre.showtimes.map((showtime) => {
          const showtimeKey = showtime.id;
          const isSelected = selectedShowtimeId === showtimeKey;

          return (
            <button
              key={showtimeKey}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                onSelectShowtime({
                  theatre,
                  showtime,
                  showtimeKey,
                  showId: showtime.id,
                })
              }
              className={`min-w-[108px] rounded-lg border px-3 py-2 text-left transition ${
                isSelected
                  ? "border-pink-500 bg-pink-50 text-pink-700 ring-2 ring-pink-100"
                  : "border-green-200 text-green-700 hover:border-pink-300 hover:text-pink-600"
              }`}
            >
              <span className="block text-sm font-semibold">{showtime.time}</span>
              <span className="mt-1 block text-xs">{showtime.format} · {showtime.price}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MovieShowtimes;
