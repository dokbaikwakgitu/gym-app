import { useCallback, useEffect, useState } from 'react';
import api from '../api/axios';

export function useClasses({
  page = 1,
  limit = 3,
  isLadiesOnly = false,
  sort = '-createdAt',
} = {}) {
  const [classes, setClasses] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchClasses = useCallback(async () => {
    const now = new Date();
    try {
      setIsLoading(true);
      setError('');

      const params = { page, limit, sort };
      if (isLadiesOnly) params.isLadiesOnly = true;

      const res = await api.get('/classes', { params });
      setClasses(res.data.data.classes);
      
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setError(
        err.response?.data?.message || 'There was an error loading data...',
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, isLadiesOnly, sort]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  return {
    classes,
    setClasses,
    totalPages,
    isLoading,
    error,
    fetchClasses,
  };
}
