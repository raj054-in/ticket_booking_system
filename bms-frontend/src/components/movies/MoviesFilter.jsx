const MoviesFilter = ({ filterGroups, selectedFilters, onToggleFilter, onClear }) => {
  const hasSelectedFilters = Object.values(selectedFilters).some(
    (values) => values.length > 0,
  );

  return (
    <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-4">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasSelectedFilters && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-medium text-pink-600 hover:text-pink-700"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-6">
        {filterGroups.map((group) => (
          <fieldset key={group.key}>
            <legend className="mb-3 text-sm font-semibold text-gray-800">
              {group.label}
            </legend>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {group.options.map((option) => {
                const isSelected = selectedFilters[group.key].includes(option);

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleFilter(group.key, option)}
                    className={`rounded-full border px-3 py-1.5 text-left text-sm transition lg:w-full ${
                      isSelected
                        ? "border-pink-500 bg-pink-50 font-medium text-pink-700"
                        : "border-gray-200 text-gray-600 hover:border-pink-300 hover:text-pink-600"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </aside>
  );
};

export default MoviesFilter;
