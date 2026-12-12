import api from '@/api/axios';
import { useContext, createContext, useEffect, useState } from 'react';

const PlanContext = createContext();

function PlanProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState([]);
  const [err, setErr] = useState('');

  useEffect(function () {
    async function fetchPlan() {
      try {
        setIsLoading(true);
        const res = await api.get('/plans');
        console.log(res.data.data);

        setPlan(res.data.data);
      } catch (error) {
        setErr(
          error.response?.data?.message || 'There was an error loading data...',
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchPlan();
  }, []);
  return (
    <PlanContext.Provider
      value={{ setIsLoading, setPlan, setErr, isLoading, plan, err }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (context === undefined)
    throw new Errow('Plan Context was used outside of Plan Provider ');

  return context;
}

export default PlanProvider;
