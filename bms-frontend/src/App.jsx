import { Route, Routes } from "react-router-dom"
import Headers from "./components/shared/Header"
import Footer from "./components/shared/Footer"
import HomePage from "./pages/HomePage"
import Movies from "./pages/Movies"
import MovieDetail from "./pages/MovieDetail"
import Profile from "./pages/Profile"
import Orders from "./pages/Orders"

function App() {

  return (
    <>
      <div className="flex flex-col min-h-screen">
          <Headers />
        <main className="flex-grow">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<Movies/>} />
          <Route path="/movies/:id" element={<MovieDetail/>} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          </Routes>
        </main>
          <Footer/>
      </div>
    </>
  )
}

export default App
