import { useAuth } from '@/context/AuthContext';
import { Spinner } from './ui/spinner';
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedAdminRoute({ children }) {
  const { user, isLoading, setIsLoginOpen } = useAuth(); // replace with your auth hook/context

  useEffect(() => {
    if (!isLoading && !user) setIsLoginOpen(true);
  }, [isLoading, user, setIsLoginOpen]);

  if (isLoading) return <Spinner />;

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedAdminRoute;
