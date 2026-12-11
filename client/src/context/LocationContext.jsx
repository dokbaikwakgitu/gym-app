import { useContext, createContext, useState, useEffect } from 'react';
import api from '@/api/axios';

const LocationContext = createContext();

function LocationProvider({ children }) {
  const [locs, setLocs] = useState([]); //all location object array
  const [location, setLocation] = useState(null); //single location
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState('');

  useEffect(function () {
    async function locationFetch() {
      try {
        setIsLoading(true);
        setErr('');
        const res = await api.get('/locations');
        const data = res.data.data.locations;
        setLocs(data);
        setLocation(data[0] || null);
      } catch (err) {
        console.dir(err);
        setErr(
          err.response?.data?.message || 'There was an error loading data...',
        );
      } finally {
        setIsLoading(false);
      }
    }

    locationFetch();
  }, []);

  return (
    <LocationContext.Provider
      value={{ locs, setLocs, location, setLocation, isLoading, err }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined)
    throw new Error('Location was used outside of Location Provider ');

  return context;
}

export default LocationProvider;
