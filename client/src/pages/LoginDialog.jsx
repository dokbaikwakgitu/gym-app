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
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import api from '@/api/axios';
import { Spinner } from '@/components/ui/spinner';
import { useNavigate } from 'react-router-dom';

function LoginDialog({ open, onOpenChange, setUser }) {
  const navigate = useNavigate();
  const [login, setLogin] = useState({
    name: '',
    password: '',
    email: '',
  });
  const [err, setErr] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setLogin((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function postLogin(e) {
    e.preventDefault();
    setErr('');
    setIsLoading(true);

    try {
      const res = await api.post('/auth/login', login);

      const loggedInUser = res.data.data.user;
      setUser(loggedInUser);
      setLogin({ name: '', password: '', email: '' });
      onOpenChange(false);

      if (loggedInUser.role === 'admin') {
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setErr(err.response?.data?.message || 'Something went wrong!');
      console.error('Full login error:', err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-106.25 bg-amber-50">
        {isLoading ? (
          <Spinner className="size-12 mx-auto shimmer-color-gray-400" />
        ) : (
          <>
            <form
              onSubmit={(e) => postLogin(e)}
              className="flex flex-col gap-3"
            >
              <DialogHeader>
                <DialogTitle>Welcome back</DialogTitle>
                <DialogDescription>
                  Enter your credentials to access your Cat Gym account.
                </DialogDescription>
              </DialogHeader>
              <div>
                <Label htmlFor="email" className="mb-1">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  value={login.email}
                  onChange={(e) => handleChange(e)}
                ></Input>
              </div>
              <div>
                <Label htmlFor="password" className="mb-1">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  value={login.password}
                  onChange={(e) => handleChange(e)}
                ></Input>
              </div>
              {err && <p className="text-sm text-red-600">{err}</p>}
              <Button type="submit">Login</Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default LoginDialog;
