import { useState } from "react";
import { sampleMovieDetail } from "../utils/movieDetails";
import MovieBookingBar from "../components/movies/MovieBookingBar";
import MovieDateSelector from "../components/movies/MovieDateSelector";
import MovieDetailHero from "../components/movies/MovieDetailHero";
import MovieInformation from "../components/movies/MovieInformation";
import MovieTheatres from "../components/movies/MovieTheatres";

const MovieDetail = () => {
  const movie = sampleMovieDetail;
  const [selectedDateId, setSelectedDateId] = useState(movie.dates[0].id);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const selectedDate = movie.dates.find((date) => date.id === selectedDateId);

  const selectDate = (dateId) => {
    setSelectedDateId(dateId);
    setSelectedBooking(null);
  };

  return (
    <div className="bg-gray-50 pb-10">
      <MovieDetailHero movie={movie} />

      <main className="mx-auto max-w-screen-xl space-y-8 px-4 py-8">
        <MovieInformation movie={movie} />
        <MovieDateSelector
          dates={movie.dates}
          selectedDateId={selectedDateId}
          onSelectDate={selectDate}
        />
        <MovieTheatres
          theatres={selectedDate.theatres}
          selectedShowtimeId={selectedBooking?.showtimeKey}
          onSelectShowtime={setSelectedBooking}
        />
        <MovieBookingBar selectedBooking={selectedBooking} />
      </main>
    </div>
  );
};

export default MovieDetail;
