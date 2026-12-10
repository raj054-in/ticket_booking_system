import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import mainLogo from '../../assets/main-icon.png'
import { FaChevronDown, FaExclamationCircle, FaSearch, FaSpinner } from 'react-icons/fa'
import { locationContext } from '../../context/LocationContext'

const cities = ["Dharan", "Kathmandu", "Pokhara", "Biratnagar", "Birgunj", "Butwal", "Nepalgunj", "Hetauda", "Janakpur", "Dhangadhi"]
const primaryNavItems = ['Movies', 'Stream', 'Events', 'Plays', 'Sports', 'Activities']
const secondaryNavItems = ['List Your Show', 'Corporates', 'Offers', 'Gift Cards']

const Header = () => {
  const {location, loading, error} = useContext(locationContext)
  const [selectedCity, setSelectedCity] = useState(cities[0])
  const [isCityMenuOpen, setIsCityMenuOpen] = useState(false)

  useEffect(() => {
    const detectedCity = location?.city || location?.locality
    const matchingCity = cities.find((city) => city.toLowerCase() === detectedCity?.toLowerCase())

    if (matchingCity) {
      setSelectedCity(matchingCity)
    }
  }, [location])

  return (
    <div className='w-full text-sm bg-white'>
      {/* Top Navbar */}
        <div className='flex justify-between items-center max-w-screen-xl mx-auto px-4 py-3'>
          {/* left part of the upper Navbar */}
            <div className='flex items-center space-x-5'>
                <img src={mainLogo} alt="logo" className="h-8 object-contain cursor-pointer "  />
               
            <div className="relative">
              <input type="text" placeholder="Search for Movies,Events,Plays and Activities" className="border border-gray-300 rounded-full py-2 px-4 w-100 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            </div>
            {/* right part of the upper Navbar */}
            <div className='flex items-center gap-4'>
              <div className='relative'>
                <button
                  type='button'
                  onClick={() => setIsCityMenuOpen((isOpen) => !isOpen)}
                  className='flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2 text-gray-700 shadow-sm transition hover:border-gray-300'
                  aria-haspopup='listbox'
                  aria-expanded={isCityMenuOpen}
                >
                  {loading ? <FaSpinner className='animate-spin text-pink-500' /> : null}
                  <span>{loading ? 'Detecting location...' : selectedCity}</span>
                  <FaChevronDown className='text-xs text-gray-500' />
                </button>

                {error && !loading ? (
                  <p
                    className='absolute right-0 mt-1 flex w-max max-w-56 items-center gap-1 text-xs text-red-500'
                    title={error}
                    role='status'
                  >
                    <FaExclamationCircle />
                    Location unavailable
                  </p>
                ) : null}

                {isCityMenuOpen && (
                  <ul
                    className='absolute right-0 z-10 mt-2 w-40 overflow-hidden rounded-md border border-gray-200 bg-white py-1 shadow-lg'
                    role='listbox'
                    aria-label='Choose a city'
                  >
                    {cities.map((city) => (
                      <li key={city}>
                        <button
                          type='button'
                          onClick={() => {
                            setSelectedCity(city)
                            setIsCityMenuOpen(false)
                          }}
                          className='w-full px-4 py-2 text-left text-gray-700 transition hover:bg-pink-50 hover:text-pink-600'
                          role='option'
                          aria-selected={selectedCity === city}
                        >
                          {city}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Link
                to='/orders'
                className='hidden text-sm font-medium text-gray-600 transition hover:text-pink-600 sm:block'
              >
                Orders
              </Link>
              <Link
                to='/profile'
                className='rounded-md bg-pink-500 px-5 py-2 font-medium text-white transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300'
              >
                My account
              </Link>
            </div>
        </div>
      {/* Bottom Navbar */}
      <nav className='border-t border-gray-100 bg-gray-50' aria-label='Main navigation'>
        <div className='flex max-w-screen-xl mx-auto items-center justify-between gap-6 overflow-x-auto px-4 py-2'>
          <div className='flex shrink-0 items-center gap-6'>
            {primaryNavItems.map((item) => (
              item === 'Movies' ? (
                <Link
                  key={item}
                  to='/movies'
                  className='whitespace-nowrap font-bold text-gray-700 transition hover:text-pink-600'
                >
                  {item}
                </Link>
              ) : (
                <a
                  key={item}
                  href='#'
                  className='whitespace-nowrap font-bold text-gray-700 transition hover:text-pink-600'
                >
                  {item}
                </a>
              )
            ))}
          </div>

          <div className='ml-auto flex shrink-0 items-center gap-6'>
            {secondaryNavItems.map((item) => (
              <a
                key={item}
                href='#'
                className='whitespace-nowrap text-xs text-gray-600 transition hover:text-pink-600'
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Header
