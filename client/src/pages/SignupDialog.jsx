import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogDescription,
  DialogFooter,
} from '../components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import api from '@/api/axios';
import { Spinner } from '@/components/ui/spinner';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const SIGNUP_LABEL = [
  { id: 'username', label: 'Username', type: 'text' },
  { id: 'email', label: 'Email', type: 'text' },
  { id: 'phone', label: 'Mobile Number', type: 'text' },
  { id: 'password', label: 'Password', type: 'password' },
];

function SignupDialog() {
  const { isSignupOpen, setIsSignupOpen } = useAuth();

  return (
    <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sign Up Form</DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-3 space-y-0">
          {SIGNUP_LABEL.map((item) => (
            <div key={item.id}>
              <Label className="mb-1">{item.label}</Label>
              <Input name={item.id}></Input>
            </div>
          ))}
          <Button type="submit" className="w-full">
            Sign Up
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default SignupDialog;
