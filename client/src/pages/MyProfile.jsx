import Footer from '@/components/Footer';
import PageNav from '@/components/PageNav';
import ProfileCard from '@/components/ProfileCard';
import ProfilePic from '@/components/ProfilePic';
import Section from '@/components/Section';
import { useState, useEffect } from 'react';
import api from '@/api/axios';
import { useAuth } from '@/context/AuthContext';

function MyProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState('');
  // const [me, setMe] = useState({});
  const { user: me } = useAuth();

  // useEffect(() => {
  //   async function fetchProfile() {
  //     try {
  //       setIsLoading(true);
  //       setErr('');

  //       const res = await api.get('/users/me');
  //       setMe(res.data.data.user);
  //     } catch (error) {
  //       setErr('Failed to fetch profile');
  //       setIsLoading(false);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   }

  //   fetchProfile();
  // }, []);

  return (
    <div className="flex flex-col justify-between min-h-screen bg-grey-200">
      <PageNav />
      <Section className="flex flex-col items-center max-w-2xl">
        <ProfilePic me={me} />
        <ProfileCard me={me} />
      </Section>
      <Footer />
    </div>
  );
}

export default MyProfile;
