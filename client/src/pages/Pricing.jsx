import PageNav from '../components/PageNav';
import Footer from '../components/Footer';
import Section from '../components/Section';

import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Spinner } from '../components/ui/spinner';

import PlanCard from '@/components/PlanCard';

function Pricing() {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState([]);
  const [err, setErr] = useState();
  const [active, setActive] = useState('month');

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

  const monthlyPlans = plan
    .filter((p) => p.durationDays === 30)
    .sort((a, b) => a.price - b.price);
  const weeklyPlans = plan
    .filter((p) => p.durationDays === 7)
    .sort((a, b) => a.price - b.price);
  const dayPlans = plan
    .filter((p) => p.durationDays === 1)
    .sort((a, b) => a.price - b.price);

  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />
      <Section>
        <h1 className="text-3xl font-semibold tracking-tight">Pricing</h1>
        <p className="mt-2 text-muted-foreground">
          Membership plans provided...
        </p>

        <div className="flex gap-8 mt-2 font-extralight border-b-3">
          <a
            href="#month"
            onClick={() => setActive('month')}
            className={
              active === 'month'
                ? 'pb-4 border-b-3 border-gray-500'
                : 'pb-4 border-b-3'
            }
          >
            Monthly
          </a>
          <a
            href="#week"
            onClick={() => setActive('week')}
            className={
              active === 'week'
                ? 'pb-4 border-b-3 border-gray-500'
                : 'pb-4 border-b-3'
            }
          >
            {' '}
            Weekly
          </a>
          <a
            href="#day"
            onClick={() => setActive('day')}
            className={
              active === 'day'
                ? 'pb-4 border-b-3 border-gray-500'
                : 'pb-4 border-b-3'
            }
          >
            Days
          </a>
        </div>

        {isLoading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <Spinner className="size-12" />
          </div>
        ) : (
          <>
            {/* //--------------------MONTHLY PLAN-------------------- */}
            <section id="month">
              <h1 className="text-2xl mt-3">Monthly Plans</h1>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                {monthlyPlans.map((item) => (
                  <PlanCard key={item.id} plan={item} />
                ))}
              </div>
            </section>
            {/* //--------------------WEEKLY PLANS-------------------- */}
            <section id="week">
              <h2 className="text-2xl mt-3">Weekly Plans</h2>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                {weeklyPlans.map((item) => (
                  <PlanCard key={item.id} plan={item} />
                ))}
              </div>
            </section>
            {/* //--------------------DAY PLANS-------------------- */}
            <section id="day">
              <h2 className="text-2xl mt-3">Day Plans</h2>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                {dayPlans.map((item) => (
                  <PlanCard key={item.id} plan={item} />
                ))}
              </div>
            </section>
          </>
        )}
        {err && <p className="text-destructive">{err}</p>}
      </Section>
      <Footer />
    </main>
  );
}

export default Pricing;
