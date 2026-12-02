import api from '@/api/axios';
import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const MembershipContext = createContext();

export function MembershipProvider({ children }) {
  const { user } = useAuth();
  const [err, setErr] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [myMember, setMyMember] = useState(null);

  useEffect(() => {
    if (!user) {
      setMyMember(null);
      return;
    }

    async function fetchMyMembership() {
      try {
        setIsLoading(true);
        setErr('');
        const res = await api.get('/memberships');
        setMyMember(res.data.data.membership);
      } catch (err) {
        setErr(
          err.response?.data?.message || 'There was an error loadin data...',
        );
      } finally {
        setIsLoading(false);
      }
    }
    fetchMyMembership();
  }, [user?.id]);

  return (
    <MembershipContext.Provider value={{ myMember, isLoading, err }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (context === undefined)
    throw new Error('Membership was used outside of Auth Provider');

  return context;
}
