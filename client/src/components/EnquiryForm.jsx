import api from '@/api/axios';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Link } from 'react-router-dom';

import { Label } from '../components/ui/label';
import { Input } from '@base-ui/react/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from './ui/button';

function EnquiryForm({
  postMessage,
  handleChange,
  isLoading,
  isSuccess,
  success,
  err,
  form,
}) {
  return (
    <form className="p-6 space-y-4" onSubmit={(e) => postMessage(e)}>
      <CardTitle className="text-xl mb-9">What can we help you with?</CardTitle>
      <div className=" space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          className=" border rounded-sm"
          name="name"
          value={form.name}
          onChange={(e) => handleChange(e)}
        ></Input>
      </div>
      <div className=" space-y-2">
        <Label htmlFor="email">Email Addres</Label>
        <Input
          className=" border rounded-sm"
          name="email"
          value={form.email}
          onChange={(e) => handleChange(e)}
        ></Input>
      </div>
      <div className=" space-y-2">
        <Label htmlFor="phone-number">Mobile Number</Label>
        <Input
          className=" border rounded-sm"
          name="phone"
          value={form.phone}
          onChange={(e) => handleChange(e)}
        ></Input>
      </div>
      <div className=" space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          className=" border rounded-sm"
          name="message"
          value={form.message}
          onChange={(e) => handleChange(e)}
          rows={7}
        ></Textarea>
        {err && <p className="text-sm text-red-500">{err}</p>}
        {success && <p className="text-sm text-green-600">{success}</p>}

        <Button
          type="submit"
          className="ml-auto block"
          disabled={
            isLoading ||
            !form.name ||
            !form.email ||
            !form.phone ||
            !form.message
          }
        >
          Submit
        </Button>
      </div>
    </form>
  );
}

export default EnquiryForm;
