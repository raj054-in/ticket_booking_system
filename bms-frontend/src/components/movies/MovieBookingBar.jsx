const MovieBookingBar = ({ selectedBooking }) => {
  if (!selectedBooking) {
    return null;
  }

  const { theatre, showtime } = selectedBooking;

  return (
    <aside className="sticky bottom-4 z-10 mt-6 rounded-xl bg-gray-900 p-4 text-white shadow-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-gray-400">Selected showtime</p>
          <p className="mt-1 font-semibold">{theatre.name}</p>
          <p className="mt-1 text-sm text-gray-300">
            {showtime.time} · {showtime.format} · {showtime.price}
          </p>
        </div>
        <button
          type="button"
          className="rounded-md bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-600"
        >
          Proceed to seats
        </button>
      </div>
    </aside>
  );
};

export default MovieBookingBar;
