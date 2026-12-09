import Section from '@/components/Section';
import { useEffect, useState } from 'react';
import api from '@/api/axios';
import { Spinner } from '@/components/ui/spinner';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function AdminDashboard() {
  const [err, setErr] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [stat, setAdminStats] = useState(null);

  useEffect(() => {
    async function fetchAdminStats() {
      try {
        setIsLoading(true);
        setErr('');
        const res = await api.get('/stats');
        setAdminStats(res.data.data);
      } catch (error) {
        setErr(error.response?.data.message || 'something gone wrong!!');
      } finally {
        setIsLoading(false);
      }
    }

    fetchAdminStats();
  }, []);

  if (err) return <p className="text-red-600">{err}</p>;
  if (!stat) return <Spinner className="size-7" />;

  const statCard = [
    { id: 1, title: 'Active Members', value: stat.activeMemberships },
    {
      id: 2,
      title: 'MembershipRevenue',
      value: `RM ${stat.membershipRevenue}`,
    },
    {
      id: 3,
      title: 'Total Bookings',
      value: stat.totalBookings,
    },
    { id: 4, title: 'Booking Revenue', value: `RM ${stat.bookingRevenue}` },
  ];

  return (
    <Section>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="text-sm text-slate-500 mb-2">
          Welcome back! Here is what is happening at the gym today.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCard.map((card) => (
          <Card key={card.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default AdminDashboard;
