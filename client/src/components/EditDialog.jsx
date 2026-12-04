import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogContent,
} from './ui/dialog';
import { useState } from 'react';
import EditItem from './EditItem';
import { Button } from './ui/button';
import api from '@/api/axios';
import { Spinner } from './ui/spinner';
import { useAuth } from '@/context/AuthContext';

function EditDialog({ open, onOpenChange }) {
  const { user, setUser } = useAuth();

  const [isSubmit, setIsSubmit] = useState(false);
  const [err, setErr] = useState('');
  const [input, setInput] = useState({
    email: '',
    phone: '',
    emergencyContact: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function updateUser() {
    setIsSubmit(true);
    setErr('');

    try {
      const cleanInput = Object.fromEntries(
        Object.entries(input).filter(([_, value]) => value.trim() !== ''),
      );
      const res = await api.patch('/users/me', cleanInput);
      setUser(res.data.data.user);
      setInput({
        email: '',
        phone: '',
        emergencyContact: '',
      });
      onOpenChange(false);
    } catch (error) {
      setErr(error?.response?.data?.message || 'Something gone wrong!');
    } finally {
      setIsSubmit(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>Edit Form</DialogTitle>
          <DialogDescription>
            Leave any field blank or unchanged if you don't want to update
            it.{' '}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <EditItem
            name="email"
            label="Email"
            input={input}
            handleChange={handleChange}
          />
          <EditItem
            name="phone"
            label="Mobile Number"
            input={input}
            handleChange={handleChange}
          />
          <EditItem
            name="emergencyContact"
            label="Emergency Contact"
            input={input}
            handleChange={handleChange}
          />
        </div>

        <p className="text-sm text-red-500">{err ? err : null}</p>

        <Button
          className="cursor-pointer"
          onClick={() => updateUser()}
          disabled={!(input.email || input.phone || input.emergencyContact)}
        >
          {isSubmit ? <Spinner /> : 'Submit'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default EditDialog;
