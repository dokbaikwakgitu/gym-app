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
  const [editInfo, setEditInfo] = useState({
    durationDays: '',
    name: '',
    quota: '',
    price: '',
    desc: '',
    famAccess: '',
    isFirstTimeOnly: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setEditInfo((prev) => ({
      ...prev,
      [name]: value,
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
        <form onSubmit={() => editPlan(plan.id)}>
          {EDIT_PLAN.map((plan) => (
            <div key={plan.id}>
              <Label>{plan.label}</Label>
              <Input
                type={plan.type}
                name={plan.id}
                value={editInfo[plan.id]}
                onChange={(e) => handleChange(e)}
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
