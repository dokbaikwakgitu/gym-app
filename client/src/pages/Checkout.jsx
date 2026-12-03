import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Spinner } from '@/components/ui/spinner';
import api from '@/api/axios';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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

    if (type === 'plan') fetchPlan();
  }, [type, id]);

  async function buyPlan() {
    try {
      setIsSubmit(true);
      setErr('');

      const res = await api.post('/memberships', { planId: Number(id) });
      navigate('/');
    } catch (error) {
      setErr(error.response.data.message || 'Could not fetch the data!');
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
    <div className="flex flex-col min-h-screen justify-center items-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <h1 className="text-lg font-semibold">{page?.name}</h1>
          <CardDescription>{page?.desc}</CardDescription>
        </CardHeader>

        {page && (
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium">{page.durationDays} days</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Quota</span>
              <span className="font-medium">{page.quota} days</span>
            </div>

            <div className="flex justify justify-between items-center ">
              <span className="font-semibold">Total</span>
              <span className="text-base font-bold">RM {page.price}</span>
            </div>
          </CardContent>
        )}

        <CardFooter>
          <Button
            className="w-full"
            onClick={() => buyPlan()}
            disabled={isSubmit}
          >
            {isSubmit ? <Spinner className="" /> : 'Confirm & Pay'}
          </Button>
        </CardFooter>
      </Card>
      <p className="p-1 text-xs text-red-500 ">{err ? err : null}</p>
    </div>
  );
}

export default Checkout;
