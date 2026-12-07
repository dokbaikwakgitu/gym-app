import { useContext, useEffect, useState, createContext } from 'react';
import api from '@/api/axios';
import { useAuth } from './AuthContext';

const BookingContext = createContext();

function BookingProvider({ children }) {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState('');
  const [myBooking, setMyBooking] = useState(null);

  useEffect(() => {
    async function fetchMyBooking() {
      try {
        setIsLoading(true);
        setErr('');
        const res = await api.get('/bookings');

        setMyBooking(res.data.data.classBooked);
      } catch (error) {
        setErr(
          error?.response?.data?.message ||
            'There is an error loading the data...',
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchMyBooking();
  }, [user?.id]);

  return (
    <BookingContext.Provider value={{ myBooking, isLoading, err }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined)
    throw new Error('Booking was used outside of Auth Provider');

  return context;
}

export default BookingProvider;
