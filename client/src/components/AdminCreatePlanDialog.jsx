import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useState } from 'react';
import api from '@/api/axios';
import { usePlan } from '@/context/PlanContext';

const CREATE_PLAN = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'durationDays', label: 'Validity', type: 'number' },
  { id: 'quota', label: 'Day Quota', type: 'number' },
  { id: 'price', label: 'Plan Price', type: 'number' },
  { id: 'desc', label: 'Description', type: 'textarea' },
  { id: 'famAccess', label: 'Family Access', type: 'checkbox' },
  { id: 'isFirstTimeOnly', label: 'Free First Timer', type: 'checkbox' },
];

function AdminCreatePlanDialog({
  setIsCreatePlanDialogOpen,
  isCreatePlanDialogOpen,
}) {
  const [createPlanErr, setCreatePlanError] = useState();
  const { fetchPlan } = usePlan();
  const [createInfo, setCreateInfo] = useState({
    durationDays: '',
    name: '',
    quota: '',
    price: '',
    desc: '',
    famAccess: false,
    isFirstTimeOnly: false,
  });

  async function createPlan(e) {
    e.preventDefault();
    try {
      setCreatePlanError('');
      await api.post('plans/', createInfo);
      fetchPlan();
      setIsCreatePlanDialogOpen(false);
      setCreateInfo({
        durationDays: '',
        name: '',
        quota: '',
        price: '',
        desc: '',
        famAccess: false,
        isFirstTimeOnly: false,
      });
    } catch (error) {
      setCreatePlanError(
        error?.response?.data?.message ||
          'Something went wrong when creating plan...',
      );
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setCreateInfo((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  return (
    <Dialog
      open={isCreatePlanDialogOpen}
      onOpenChange={setIsCreatePlanDialogOpen}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Plan</DialogTitle>
          <DialogDescription className="mb-1">
            Enter Information Of Plan To Create.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => createPlan(e)}>
          {CREATE_PLAN.map((plan) => (
            <div key={plan.id}>
              <Label>{plan.label}</Label>
              <Input
                type={plan.type}
                name={plan.id}
                checked={
                  plan.type === 'checkbox'
                    ? Boolean(createInfo[plan.id])
                    : undefined
                }
                value={
                  plan.type === 'checkbox' ? undefined : createInfo[plan.id]
                }
                onChange={handleChange}
              />
            </div>
          ))}
          {createPlanErr && <p className="text-destructive">{createPlanErr}</p>}
          <Button size="sm" type="submit">
            Create Plan
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AdminCreatePlanDialog;
