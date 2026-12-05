import Footer from '../components/Footer';
import PageNav from '../components/PageNav';
import Image from '../components/Image';
import Reviews from '../components/Reviews';
import { useMembership } from '@/context/MembershipContext';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';

function HomePage() {
  const { myMember } = useMembership();
  const { user } = useAuth();

  const activeMember = myMember?.find((row) => row.status === 'active');

  return (
    <main>
      <PageNav />
      <div className="relative">
        <Image />
        {user && (
          <Badge
            className={`
          absolute top-4 text-md right-4 px-10 py-5 ${
            activeMember
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30  '
              : 'bg-red-500/15 text-red-400 border-red-500/30 '
          }`}
          >
            {activeMember ? 'MEMBERSHIP: ACTIVE' : 'MEMBERSHIP : INACTIVE'}
          </Badge>
        )}
      </div>
      <Reviews />
      <Footer />
    </main>
  );
}

export default HomePage;
