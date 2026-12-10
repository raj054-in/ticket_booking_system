import { createContext, createElement, useEffect, useState } from 'react'
import axios from 'axios'

export const locationContext = createContext({
  location: null,
  loading: true,
  error: null,
})

const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const handleSuccess = async ({ coords }) => {
      try {
        const response = await axios.get(
          'https://api.bigdatacloud.net/data/reverse-geocode-client',
          {
            params: {
              latitude: coords.latitude,
              longitude: coords.longitude,  
              localityLanguage: 'en',
            },
          },
        )

        if (isMounted) {
          setLocation(response.data)
          setError(null)
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message || 'Unable to detect your location.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    const handleError = (geolocationError) => {
      if (isMounted) {
        setError(geolocationError.message || 'Unable to detect your location.')
        setLoading(false)
      }
    }

    if (!navigator.geolocation) {
      handleError({ message: 'Location services are not supported by your browser.' })
    } else {
      navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      })
    }

    return () => {
      isMounted = false
    }
  }, [])

  return createElement(
    locationContext.Provider,
    { value: { location, loading, error } },
    children,
  )
}

export default LocationProvider
