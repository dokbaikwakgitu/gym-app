import Section from '@/components/Section';
import { useEffect, useState } from 'react';
import api from '@/api/axios';
import { Spinner } from '@/components/ui/spinner';
import StatCard from './StatCard';
import { useSearchParams } from 'react-router-dom';
import AdminSelectFilter from '@/components/AdminSelectFilter';
import RevenueChart from './RevenueChart';

function AdminDashboard() {
  const [err, setErr] = useState('');
  // const [isLoading, setIsLoading] = useState(false);
  const [stat, setAdminStats] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const month = Number(searchParams.get('month') || new Date().getMonth());
  const year = Number(searchParams.get('year') || new Date().getFullYear());

  useEffect(() => {
    async function fetchAdminStats() {
      try {
        // setIsLoading(true);
        setErr('');
        const res = await api.get('/stats', { params: { month, year } });
        setAdminStats(res.data.data);
      } catch (error) {
        setErr(error.response?.data.message || 'something gone wrong!!');
      } finally {
        // setIsLoading(false);
      }
    }

    fetchAdminStats();
  }, [month, year]);

  const handleFilterChange = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set(key, value);
    setSearchParams(nextParams);
  };

  if (err) return <p className="text-red-600">{err}</p>;
  if (!stat)
    return (
      <Section className="min-h-[70vh] flex items-center justify-center">
        <Spinner className="size-12" />
      </Section>
    );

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
      <AdminSelectFilter
        onFilterChange={handleFilterChange}
        month={month}
        year={year}
      />

      <StatCard statCard={statCard} />

      <div className="mt-5"></div>
      <RevenueChart data={stat.chartData} />
    </Section>
  );
}

export default AdminDashboard;
