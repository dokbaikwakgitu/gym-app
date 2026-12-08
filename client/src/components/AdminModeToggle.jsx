import { useLocation, useNavigate } from 'react-router-dom';

function AdminModeToggle() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isAdminView = pathname.startsWith('/admin');

  return (
    <div className="inline-flex items-center rounded-full bg-slate-200 p-1 text-xs font-semibold">
      <button
        type="button"
        onClick={() => navigate('/admin/dashboard')}
        className={`rounded-full px-3 py-1 transition ${
          isAdminView
            ? 'bg-slate-900 text-white '
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        Admin
      </button>

      <button
        type="button"
        onClick={() => navigate('/')}
        className={`rounded-full px-3 py-1 transition ${
          !isAdminView
            ? 'bg-slate-900 text-white '
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        User
      </button>
    </div>
  );
}

export default AdminModeToggle;
