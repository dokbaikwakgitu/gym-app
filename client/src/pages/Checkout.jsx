import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Spinner } from '@/components/ui/spinner';
import api from '@/api/axios';
import CheckoutClass from '@/components/CheckoutClass';
import CheckoutPlan from '@/components/CheckoutPlan';

function Checkout() {
  const { type, id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState('');
  const [page, setPage] = useState(null);
  const [isSubmit, setIsSubmit] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPlan() {
      try {
        setIsLoading(true);
        setErr('');

        const res = await api.get(`plans/${id}`);
        setPage(res.data.data.plan);
      } catch (error) {
        setErr(err.response?.data?.message || 'Could not load plan details');
      } finally {
        setIsLoading(false);
      }
    }

    async function fetchClass() {
      try {
        setIsLoading(true);
        setErr('');

        const res = await api.get(`classes/${id}`);
        setPage(res.data.data.class);
      } catch (error) {
        setErr(error?.response?.data?.message || 'Could not load plan details');
      } finally {
        setIsLoading(false);
      }
    }
    if (type === 'plan') fetchPlan();
    if (type === 'class') fetchClass();
  }, [type, id]);

  async function buyPlan() {
    try {
      setIsSubmit(true);
      setErr('');

      const res = await api.post('/memberships', { planId: Number(id) });
      navigate('/');
    } catch (error) {
      setErr(error?.response?.data?.message || 'Could not fetch the data!');
    } finally {
      setIsSubmit(false);
    }
  }

  async function buyClass() {
    try {
      setIsSubmit(true);
      setErr('');

      const res = await api.post('/bookings', { classId: Number(id) });
      navigate('/');
    } catch (error) {
      setErr(error?.response?.data?.message || 'Could not fetch the data!');
    } finally {
      setIsSubmit(false);
    }
  }

  if (isLoading)
    return (
      <p className="p-6">
        <Spinner />
      </p>
    );

  return (
    <div>
      {type === 'plan' && (
        <CheckoutPlan
          buyPlan={buyPlan}
          isSubmit={isSubmit}
          page={page}
          err={err}
        />
      )}
      {type === 'class' && (
        <CheckoutClass
          buyClass={buyClass}
          isSubmit={isSubmit}
          page={page}
          err={err}
        />
      )}
    </div>
  );
}

export default Checkout;
