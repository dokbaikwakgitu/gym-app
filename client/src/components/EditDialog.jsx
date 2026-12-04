import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogContent,
} from './ui/dialog';

import { useState } from 'react';
import EditItem from './EditItem';

function EditDialog({ open, onOpenChange }) {
  const [input, setInput] = useState({
    email: '',
    mobile: '',
    emcontact: '',
    userid: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Form</DialogTitle>
        </DialogHeader>
        <div>
          <EditItem
            name="email"
            label="Email"
            input={input}
            handleChange={handleChange}
          />
          <EditItem
            name="mobile"
            label="Mobile Number"
            input={input}
            handleChange={handleChange}
          />
          <EditItem
            name="emcontact"
            label="Emergency Contact"
            input={input}
            handleChange={handleChange}
          />
          <EditItem
            name="userid"
            label="User Id"
            input={input}
            handleChange={handleChange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default EditDialog;
