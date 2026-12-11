import { useState } from 'react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { useLocation } from '@/context/LocationContext';
import api from '@/api/axios';
//if (selecteId && open
//if null && closed

const CLASS_FIELDS = [
  { name: 'name', label: 'Class Name', type: 'text' },
  { name: 'desc', label: 'Description', type: 'text' },
  { name: 'instructorName', label: 'Instructor', type: 'text' },
  { name: 'price', label: 'Price', type: 'number' },
  { name: 'startAt', label: 'Start Time', type: 'datetime-local' },
  { name: 'durationMinutes', label: 'Duration (mins)', type: 'number' },
  { name: 'capacity', label: 'Capacity', type: 'number' },
];

function AdminUpdateClassDialog({
  selectedClass,
  setSelectedClass,
  fetchClasses,
}) {
  const [updateClassInfo, setUpdateClassInfo] = useState({
    name: '',
    desc: '',
    instructorName: '',
    price: '',
    locationId: '',
    startAt: '',
    durationMinutes: '',
    capacity: '',
  });
  const { locs, setLocation } = useLocation();

  const [updateErr, setUpdateErr] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setUpdateClassInfo((prev) => ({ ...prev, [name]: value }));
  }

  async function updateClass(e) {
    e.preventDefault();
    setUpdateErr('');
    try {
      const res = await api.patch(
        `/classes/${selectedClass.id}`,
        updateClassInfo,
      );
      await fetchClasses();
      setSelectedClass(null);
    } catch (error) {
      setUpdateErr(
        error?.response?.data?.message ||
          'There is Something wrong while updating!',
      );
    }
  }

  return (
    <Dialog
      open={Boolean(selectedClass)}
      onOpenChange={(isOpen) => {
        if (!isOpen) setSelectedClass(null);
      }}
    >
      <DialogContent>
        <form onSubmit={(e) => updateClass(e)}>
          <DialogHeader>
            <DialogTitle>Update Class</DialogTitle>
            <DialogDescription></DialogDescription>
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
                value={updateClassInfo[field.name]}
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
              value={updateClassInfo.locationId}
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
          {updateErr && <p className="text-destructive">{updateErr}</p>}
          <div className="mt-4 flex justify-end">
            <Button type="submit">Update</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AdminUpdateClassDialog;
