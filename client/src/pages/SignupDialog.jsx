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
  const navigate = useNavigate();
  const { isSignupOpen, setIsSignupOpen, setUser } = useAuth();
  const [signupInfo, setSignupInfo] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
  });
  const [signupError, setSignupError] = useState('');

  async function fetchSignup(e) {
    e.preventDefault();

    try {
      setSignupError('');

      const res = await api.post('auth/signup', signupInfo);
      localStorage.setItem('token', res.data.token);
      setSignupInfo({
        username: '',
        email: '',
        phone: '',
        password: '',
      });
      setUser(res.data.data.user);
      setIsSignupOpen(false);
    } catch (error) {
      setSignupError(
        error?.response?.data?.message || 'There is a problem signing up',
      );
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setSignupInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sign Up Form</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => fetchSignup(e)}
          className="flex flex-col gap-3 space-y-0"
        >
          {SIGNUP_LABEL.map((item) => (
            <div key={item.id}>
              <Label className="mb-1">{item.label}</Label>
              <Input
                type={item.type}
                name={item.id}
                value={signupInfo[item.id]}
                onChange={(e) => handleChange(e)}
              ></Input>
            </div>
          ))}
          {signupError && <p className="text-destructive">{signupError}</p>}
          <Button type="submit" className="w-full">
            Sign Up
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default SignupDialog;
