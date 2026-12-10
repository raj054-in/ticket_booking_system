const MovieDateSelector = ({ dates, selectedDateId, onSelectDate }) => {
  return (
    <section aria-labelledby="date-heading">
      <h2 id="date-heading" className="text-xl font-semibold text-gray-900">
        Select a date
      </h2>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {dates.map((date) => {
          const isSelected = date.id === selectedDateId;

          return (
            <button
              key={date.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectDate(date.id)}
              className={`min-w-[76px] rounded-xl border px-3 py-3 text-center transition ${
                isSelected
                  ? "border-pink-500 bg-pink-500 text-white shadow-md"
                  : "border-gray-200 bg-white text-gray-700 hover:border-pink-300 hover:text-pink-600"
              }`}
            >
              <span className="block text-xs font-medium uppercase">{date.day}</span>
              <span className="mt-1 block text-2xl font-bold">{date.date}</span>
              <span className="block text-xs">{date.month}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default MovieDateSelector;
