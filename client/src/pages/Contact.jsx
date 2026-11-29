import PageNav from '../components/PageNav';
import Footer from '../components/Footer';
import Section from '../components/Section';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card';

import ContactInfo from '@/components/ContactInfo';
import EnquiryForm from '@/components/EnquiryForm';
import { useState } from 'react';
import api from '@/api/axios';

function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [success, setSucces] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const postMessage = async (e) => {
    e.preventDefault();
    setErr('');
    setIsLoading(true);
    setSucces('');

    try {
      const res = await api.post('/enquiries', form);
      console.log('receive enquiries', res.data.data.enquiry);
      setForm({ name: '', email: '', phone: '', message: '' });
      setSucces('Message sent!');
    } catch (err) {
      console.log(err);
      setErr(err.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />
      <Section>
        <h1 className="text-3xl font-semibold tracking-tight">Contact Us</h1>
        <p className="mt-2 text-muted-foreground pb-2">
          Contact us for any enquiries.
        </p>
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <ContactInfo />
            <EnquiryForm
              postMessage={postMessage}
              handleChange={handleChange}
              isLoading={isLoading}
              err={err}
              success={success}
              form={form}
            />
          </div>
        </Card>
      </Section>

      <Footer />
    </main>
  );
}

export default Contact;
