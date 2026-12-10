import { useMemo, useState } from "react";
import { allMovies, languages, movies as nowShowingMovies } from "../utils/constants";
import MoviesCard from "../components/movies/MoviesCard";
import MoviesFilter from "../components/movies/MoviesFilter";

const Movies = () => {
  const [activeTab, setActiveTab] = useState("nowShowing");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    ages: [],
    genres: [],
    languages: [],
  });

  const movieGroups = useMemo(() => {
    const nowShowingIds = new Set(nowShowingMovies.map((movie) => movie.id));

    return {
      nowShowing: allMovies.filter((movie) => nowShowingIds.has(movie.id)),
      comingSoon: allMovies.filter((movie) => !nowShowingIds.has(movie.id)),
    };
  }, []);

  const filterGroups = useMemo(() => {
    const genres = [
      ...new Set(allMovies.flatMap((movie) => movie.genre.split("/"))),
    ].sort();
    const ages = [...new Set(allMovies.map((movie) => movie.age))].sort();
    const availableLanguages = [
      ...new Set([
        ...languages,
        ...allMovies.flatMap((movie) => movie.languages.split(", ")),
      ]),
    ].sort();

    return [
      { key: "languages", label: "Languages", options: availableLanguages },
      { key: "genres", label: "Genres", options: genres },
      { key: "ages", label: "Age rating", options: ages },
    ];
  }, []);

  const visibleMovies = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return movieGroups[activeTab].filter((movie) => {
      const movieLanguages = movie.languages.split(", ");
      const movieGenres = movie.genre.split("/");
      const matchesSearch =
        !normalizedSearch || movie.title.toLowerCase().includes(normalizedSearch);
      const matchesLanguages =
        selectedFilters.languages.length === 0 ||
        selectedFilters.languages.some((language) =>
          movieLanguages.includes(language),
        );
      const matchesGenres =
        selectedFilters.genres.length === 0 ||
        selectedFilters.genres.some((genre) => movieGenres.includes(genre));
      const matchesAges =
        selectedFilters.ages.length === 0 || selectedFilters.ages.includes(movie.age);

      return matchesSearch && matchesLanguages && matchesGenres && matchesAges;
    });
  }, [activeTab, movieGroups, searchTerm, selectedFilters]);

  const toggleFilter = (filterKey, value) => {
    setSelectedFilters((currentFilters) => {
      const values = currentFilters[filterKey];
      const nextValues = values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value];

      return { ...currentFilters, [filterKey]: nextValues };
    });
  };

  const clearFilters = () => {
    setSelectedFilters({ ages: [], genres: [], languages: [] });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Movies</h1>
          <p className="mt-2 text-gray-500">
            Find the latest movies and book your favourite seats.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <MoviesFilter
            filterGroups={filterGroups}
            selectedFilters={selectedFilters}
            onToggleFilter={toggleFilter}
            onClear={clearFilters}
          />

          <section aria-labelledby="movie-list-heading">
            <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2" role="tablist" aria-label="Movie availability">
                {[
                  { key: "nowShowing", label: "Now Showing" },
                  { key: "comingSoon", label: "Coming Soon" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                      activeTab === tab.key
                        ? "bg-pink-500 text-white"
                        : "text-gray-600 hover:bg-pink-50 hover:text-pink-600"
                    }`}
                  >
                    {tab.label}
                    <span className="ml-1.5 text-xs opacity-80">
                      ({movieGroups[tab.key].length})
                    </span>
                  </button>
                ))}
              </div>

              <label className="w-full sm:max-w-xs">
                <span className="sr-only">Search movies</span>
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search movies"
                  className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </label>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <h2 id="movie-list-heading" className="text-xl font-semibold text-gray-900">
                {activeTab === "nowShowing" ? "Now Showing" : "Coming Soon"}
              </h2>
              <span className="text-sm text-gray-500">
                {visibleMovies.length} {visibleMovies.length === 1 ? "movie" : "movies"}
              </span>
            </div>

            {visibleMovies.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleMovies.map((movie) => (
                  <MoviesCard
                    key={movie.id}
                    movie={movie}
                    isComingSoon={activeTab === "comingSoon"}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">No movies found</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or clearing some filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setSearchTerm("");
                  }}
                  className="mt-5 rounded-md bg-pink-500 px-4 py-2 text-sm font-medium text-white hover:bg-pink-600"
                >
                  Reset search
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Movies;
