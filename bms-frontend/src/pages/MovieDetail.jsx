import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import MovieBookingBar from "../components/movies/MovieBookingBar";
import MovieDateSelector from "../components/movies/MovieDateSelector";
import MovieDetailHero from "../components/movies/MovieDetailHero";
import MovieInformation from "../components/movies/MovieInformation";
import MovieTheatres from "../components/movies/MovieTheatres";
import {
  useMovie,
  useTheater,
  useShowsByMovieDate,
  useTheaters,
} from "../hooks/bookingApi";
import {
  getUpcomingShowDates,
  toMoviePresentation,
} from "../utils/moviePresentation";

const MovieDetail = () => {
  const { id } = useParams();
  const movieQuery = useMovie(id);
  const movie = movieQuery.data
    ? toMoviePresentation(movieQuery.data)
    : null;
  const dates = useMemo(() => getUpcomingShowDates(), []);
  const [selectedDateId, setSelectedDateId] = useState(dates[0].id);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const showsQuery = useShowsByMovieDate(movie?._id, selectedDateId);
  const theatersQuery = useTheaters();
  const selectedTheaterQuery = useTheater(selectedBooking?.theatre.id);

  const theaters = useMemo(() => {
    if (!Array.isArray(showsQuery.data) || !Array.isArray(theatersQuery.data)) {
      return [];
    }

    const theatersById = new Map(
      theatersQuery.data.map((theater) => [String(theater._id), theater]),
    );
    const groups = new Map();

    showsQuery.data.forEach((show) => {
      const theaterId =
        typeof show.theater === "object" ? show.theater?._id : show.theater;
      const key = String(theaterId || show._id);
      const theater = theatersById.get(key);
      const group = groups.get(key) || {
        id: key,
        name: theater?.name || "Theater information unavailable",
        location: theater?.location || show.location || "",
        city: theater?.city || "",
        formats: [],
        showtimes: [],
      };
      const formats = new Set(group.formats);
      formats.add(show.format);
      group.formats = [...formats];

      const prices =
        show.priceMap instanceof Map
          ? [...show.priceMap.values()]
          : Object.values(show.priceMap || {});
      const numericPrices = prices.map(Number).filter(Number.isFinite);
      const startingPrice = numericPrices.length
        ? `From ${Math.min(...numericPrices)}`
        : "Price unavailable";

      group.showtimes.push({
        id: String(show._id),
        time: show.startTime,
        format: show.format,
        price: startingPrice,
      });
      groups.set(key, group);
    });

    return [...groups.values()];
  }, [showsQuery.data, theatersQuery.data]);

  const selectDate = (dateId) => {
    setSelectedDateId(dateId);
    setSelectedBooking(null);
  };

  if (movieQuery.isLoading) {
    return <p role="status" className="mx-auto max-w-screen-xl px-4 py-16">Loading movie...</p>;
  }

  if (movieQuery.isError) {
    return (
      <div role="alert" className="mx-auto max-w-screen-xl px-4 py-16 text-red-700">
        {movieQuery.error.message || "Unable to load this movie."}
      </div>
    );
  }

  if (!movie) {
    return (
      <p className="mx-auto max-w-screen-xl px-4 py-16 text-gray-600">
        Movie not found.
      </p>
    );
  }

  return (
    <div className="bg-gray-50 pb-10">
      <MovieDetailHero movie={movie} />

      <main className="mx-auto max-w-screen-xl space-y-8 px-4 py-8">
        <MovieInformation movie={movie} />
        <MovieDateSelector
          dates={dates}
          selectedDateId={selectedDateId}
          onSelectDate={selectDate}
        />
        {showsQuery.isLoading || theatersQuery.isLoading ? (
          <p role="status" className="rounded-xl bg-white p-5 text-sm text-gray-600">
            Loading theaters and showtimes...
          </p>
        ) : showsQuery.isError || theatersQuery.isError ? (
          <p role="alert" className="rounded-xl bg-white p-5 text-sm text-red-700">
            {showsQuery.error?.message ||
              theatersQuery.error?.message ||
              "Unable to load showtimes."}
          </p>
        ) : (
          <MovieTheatres
            theatres={theaters}
            selectedShowtimeId={selectedBooking?.showtimeKey}
            onSelectShowtime={(booking) => {
              setSelectedBooking(booking);
            }}
          />
        )}
        <MovieBookingBar
          selectedBooking={selectedBooking}
          theater={selectedTheaterQuery.data || selectedBooking?.theatre}
        />
      </main>
    </div>
  );
};

export default MovieDetail;
