import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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

  if (isLoading)
    return (
      <p className="p-6">
        <Spinner />
      </p>
    );
  if (err) return <p className="p-6 text-red-500">{err}</p>;

  return (
    <div className="flex min-h-screen justify-center items-center">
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
          <Button className="w-full">Confirm & Pay</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Checkout;
