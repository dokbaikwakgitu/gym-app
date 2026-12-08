import { useAuth } from '@/context/AuthContext';
import { Spinner } from './ui/spinner';
import { Children } from 'react';

function ProtectedAdminRoute({ children }) {
  const { user, isLoading } = useAuth(); // replace with your auth hook/context

  if (isLoading) return <Spinner />;

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedAdminRoute;
