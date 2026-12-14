import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from '@/components/ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useState } from 'react';
import api from '@/api/axios';
import { usePlan } from '@/context/PlanContext';

const EDIT_PLAN = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'durationDays', label: 'Validity', type: 'number' },
  { id: 'quota', label: 'Day Quota', type: 'number' },
  { id: 'price', label: 'Plan Price', type: 'number' },
  { id: 'desc', label: 'Description', type: 'textarea' },
  { id: 'famAccess', label: 'Family Access', type: 'checkbox' },
  { id: 'isFirstTimeOnly', label: 'Free First Timer', type: 'checkbox' },
];

function AdminEditPlansDialog({ selectedPlan, setSelectedPlan }) {
  const { fetchPlan } = usePlan();
  const [editInfo, setEditInfo] = useState({
    durationDays: '',
    name: '',
    quota: '',
    price: '',
    desc: '',
    famAccess: false,
    isFirstTimeOnly: false,
  });
  const [updateError, setUpdateError] = useState();

  async function updatePlan(id, e) {
    try {
      e.preventDefault();

      //create object from entries
      //create entries from object
      const sendInfo = Object.fromEntries(
        Object.entries(editInfo).filter(([_, value]) => value !== ''),
      );
      await api.patch(`plans/${id}`, sendInfo);
      fetchPlan();
      setEditInfo({
        durationDays: '',
        name: '',
        quota: '',
        price: '',
        desc: '',
        famAccess: 'false',
        isFirstTimeOnly: 'false',
      });
      setSelectedPlan(null);
    } catch (error) {
      setUpdateError(error?.response?.data?.message);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setEditInfo((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleClose() {
    setEditInfo({
      durationDays: '',
      name: '',
      quota: '',
      price: '',
      desc: '',
      famAccess: '',
      isFirstTimeOnly: '',
    });
  }

  {
    updateError && <p className="text-destructive">{updateError}</p>;
  }
  return (
    <Dialog
      open={Boolean(selectedPlan)}
      onOpenChange={(isOpen) =>
        !isOpen && (setSelectedPlan(null), handleClose())
      }
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Plan</DialogTitle>
        </DialogHeader>
        <form onSubmit={(e) => updatePlan(selectedPlan.id, e)}>
          {EDIT_PLAN.map((plan) => (
            <div key={plan.id}>
              <Label>{plan.label}</Label>
              <Input
                type={plan.type}
                name={plan.id}
                checked={
                  plan.type === 'checkbox'
                    ? Boolean(editInfo[plan.id])
                    : undefined
                }
                value={plan.type === 'checkbox' ? undefined : editInfo[plan.id]}
                onChange={handleChange}
              />
            </div>
          ))}
          <Button size="sm" type="submit">
            Update
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AdminEditPlansDialog;
