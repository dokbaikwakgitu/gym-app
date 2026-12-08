import AdminPageNav from '@/components/AdminPageNav';
import Footer from '@/components/Footer';
import { Outlet } from 'react-router-dom';

function AdminLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <AdminPageNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default AdminLayout;
