import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import api from '@/api/axios';
import { useClasses } from '@/hooks/useClasses';
import { useLocation } from '@/context/LocationContext';

const CLASS_FIELDS = [
  { name: 'name', label: 'Class Name', type: 'text' },
  { name: 'desc', label: 'Description', type: 'text' },
  { name: 'instructorName', label: 'Instructor', type: 'text' },
  { name: 'price', label: 'Price', type: 'number' },
  { name: 'startAt', label: 'Start Time', type: 'datetime-local' },
  { name: 'durationMinutes', label: 'Duration (mins)', type: 'number' },
  { name: 'capacity', label: 'Capacity', type: 'number' },
];

function AdminCreateClassDialog({
  isCreateDialogOpen,
  setIsCreateDialogOpen,
  fetchClasses,
}) {
  const [classInfo, setClassInfo] = useState({
    name: '',
    desc: '',
    instructorName: '',
    price: '',
    locationId: '',
    startAt: '',
    durationMinutes: '',
    capacity: '',
  });
  const [createError, setCreateError] = useState('');

  const { locs, setLocation } = useLocation();

  function handleChange(e) {
    const { name, value } = e.target;
    setClassInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function createClass(e) {
    e.preventDefault();

    try {
      setCreateError('');
      await api.post('/classes', classInfo);
      await fetchClasses();
      setClassInfo({
        name: '',
        desc: '',
        price: '',
        instructorName: '',
        startAt: '',
        durationMinutes: '',
      });
      setIsCreateDialogOpen(false);
    } catch (error) {
      setCreateError(
        error?.response?.data?.message ||
          'There is something wrong. While Creating',
      );
    }
  }

  return (
    <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
      <DialogContent className="sm:max-w-106.25 bg-amber-50">
        <form onSubmit={(e) => createClass(e)}>
          <DialogHeader>
            <DialogTitle>Create Class</DialogTitle>
            <DialogDescription className="mb-1">
              Enter Information Of Class To Create.
            </DialogDescription>
          </DialogHeader>

          {CLASS_FIELDS.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name} className="mb-1">
                {field.label}
              </Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                value={classInfo[field.name]}
                onChange={handleChange}
                className="mb-1"
              />
            </div>
          ))}
          <div>
            <Label htmlFor="locationId">Location</Label>
            <select
              id="locationId"
              name="locationId"
              value={classInfo.locationId}
              onChange={handleChange}
              className="h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
            >
              <option value="">Select a location...</option>
              {locs.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>
          {createError && <p className="text-destructive">{createError}</p>}
          <div className="mt-4 flex justify-end">
            <Button type="submit">Create</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AdminCreateClassDialog;

{
}
