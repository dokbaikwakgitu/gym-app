import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Spinner } from './ui/spinner';
import { useEffect } from 'react';

function ProtectedRoute({ children }) {
  const { user, isLoading, isLoginOpen, setIsLoginOpen } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) setIsLoginOpen(true);
  }, [isLoading, user, setIsLoginOpen]);

  if (isLoading) {
    return <Spinner />;
  }

  if (!user) {
    return <Navigate replace to="/" />;
  }

  return children;
}

export default ProtectedRoute;
