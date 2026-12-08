import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

function AdminNav({ className }) {
  return (
    <div>
      <ul className={cn(className)}>
        <li>
          <NavLink to="dashboard">Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="classes">Classes</NavLink>
        </li>
        <li>
          <NavLink to="memberships">Membership</NavLink>
        </li>
      </ul>
    </div>
  );
}

export default AdminNav;
