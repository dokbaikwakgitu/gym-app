import PlanSection from '@/components/PlanSection';
import Section from '@/components/Section';
import { Spinner } from '@/components/ui/spinner';
import { usePlan } from '@/context/PlanContext';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

function AdminPlans() {
  const { isLoading, plan, err } = usePlan();
  const [active, setActive] = useState('month');
  const renderCustomButtons = (item) => (
    <div className="flex gap-2">
      <Button size="sm" onClick={() => setSelectedPlan(item)}>
        Edit
      </Button>
      <Button
        size="sm"
        variant="destructive"
        onClick={() => handleDelete(item.id)}
      >
        Delete
      </Button>
    </div>
  );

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
    <Section>
      <h1 className="text-3xl font-semibold tracking-tight">Manage Pricing</h1>
      <p className="mt-2 text-muted-foreground">
        Create, view, and remove scheduled gym classes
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
          <PlanSection
            id="month"
            plans={monthlyPlans}
            title="Monthly Plans"
            renderCustomButtons={renderCustomButtons}
          />
          <PlanSection
            id="week"
            plans={weeklyPlans}
            title="Weekly Plans"
            renderCustomButtons={renderCustomButtons}
          />
          <PlanSection
            id="day"
            plans={dayPlans}
            title="Days Plans"
            renderCustomButtons={renderCustomButtons}
          />
        </>
      )}
      {err && <p className="text-destructive">{err}</p>}
    </Section>
  );
}

export default AdminPlans;
