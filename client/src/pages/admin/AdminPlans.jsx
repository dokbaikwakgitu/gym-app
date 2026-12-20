import PlanSection from '@/components/PlanSection';
import Section from '@/components/Section';
import { Spinner } from '@/components/ui/spinner';
import { usePlan } from '@/context/PlanContext';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import api from '@/api/axios';
import AdminEditPlansDialog from '@/components/AdminEditPlansDialog';
import AdminCreatePlanDialog from '@/components/AdminCreatePlanDialog';

function AdminPlans() {
  const { isLoading, plan, err, fetchPlan } = usePlan();
  const [active, setActive] = useState('month');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [deleteErr,setDeleteErr] = useState('');
  const [isDeleted, setIsDeleted] = useState(false);
  const [isCreatePlanDialogOpen, setIsCreatePlanDialogOpen] = useState(false);

  async function handleDelete(id) {
    try {
      setIsDeleted(true);
      setDeleteErr('');
      await api.delete(`plans/${id}`);
      fetchPlan();
    } catch (error) {
      setDeleteErr(
        error?.response?.data?.message || 'There is something wrong!',
      );
    } finally {
      setIsDeleted(false);
    }
  }

  const renderCustomButtons = (item) => (
    <div className="flex gap-2 ">
      <Button size="sm" onClick={() => setSelectedPlan(item)}>
        Edit
      </Button>
      <Button
        size="sm"
        variant="destructive"
        onClick={() => handleDelete(item.id)}
        disabled={isDeleted}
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

  const PLAN_SECTION = [
    { id: 'month', plans: monthlyPlans, title: 'Monthly Plans' },
    { id: 'week', plans: weeklyPlans, title: 'Weekly Plans' },
    { id: 'day', plans: dayPlans, title: 'Days Plans' },
  ];

  const PLAN_TABS = [
    { id: 'month', href: '#month', label: 'Monthly' },
    { id: 'week', href: '#week', label: 'Weekly' },
    { id: 'day', href: '#day', label: 'Days' },
  ];

  return (
    <Section>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Manage Pricing
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create, view, and remove scheduled gym classes
          </p>
        </div>
        <Button onClick={() => setIsCreatePlanDialogOpen(true)}>
          + Create Plan
        </Button>
        <AdminCreatePlanDialog 
        setIsCreatePlanDialogOpen={setIsCreatePlanDialogOpen}
        isCreatePlanDialogOpen={isCreatePlanDialogOpen}
        />
      </div>

      <div className="flex gap-8 mt-2 font-extralight border-b-3">
        {PLAN_TABS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setActive(item.id)}
            className={
              active === item.id
                ? 'pb-4 border-b-3 border-gray-500'
                : 'pb-4 border-b-3'
            }
          >
            {item.label}
          </a>
        ))}
      </div>

      {isLoading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner className="size-12" />
        </div>
      ) : (
        <>
          {PLAN_SECTION.map((item) => (
            <PlanSection
              key={item.id}
              id={item.id}
              plans={item.plans}
              title={item.title}
              renderCustomButtons={renderCustomButtons}
            />
          ))}
        </>
      )}
      {err && <p className="text-destructive">{err}</p>}
      <AdminEditPlansDialog
        selectedPlan={selectedPlan}
        setSelectedPlan={setSelectedPlan}
      />
    </Section>
  );
}

export default AdminPlans;
