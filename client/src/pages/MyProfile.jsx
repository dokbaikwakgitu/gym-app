import Footer from '@/components/Footer';
import PageNav from '@/components/PageNav';
import ProfileCard from '@/components/ProfileCard';
import ProfilePic from '@/components/ProfilePic';
import Section from '@/components/Section';

function MyProfile() {
  return (
    <div className="flex flex-col justify-between min-h-screen bg-grey-200">
      <PageNav />
      <Section className="flex flex-col items-center max-w-2xl">
        <ProfilePic />
        <ProfileCard />
      </Section>
      <Footer />
    </div>
  );
}

export default MyProfile;
