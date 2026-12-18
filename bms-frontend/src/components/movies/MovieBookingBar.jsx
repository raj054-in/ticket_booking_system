const MovieBookingBar = ({ selectedBooking, theater }) => {
  if (!selectedBooking) {
    return null;
  }

  const { theatre: selectedTheatre, showtime } = selectedBooking;

  return (
    <aside className="mt-6 rounded-xl bg-gray-900 p-4 text-white shadow-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-gray-400">Selected showtime</p>
          <p className="mt-1 font-semibold">{theater?.name || selectedTheatre.name}</p>
          <p className="mt-1 text-sm text-gray-300">
            {showtime.time} · {showtime.format} · {showtime.price}
          </p>
        </div>
      </div>
      <p className="mt-4 border-t border-gray-700 pt-4 text-sm text-gray-300">
        Booking and seat reservation are not available yet.
      </p>
    </aside>
  );
};

export default MovieBookingBar;
