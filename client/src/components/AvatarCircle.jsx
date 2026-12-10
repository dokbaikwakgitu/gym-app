import {
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenu,
  DropdownMenuItem,
} from './ui/dropdown-menu.jsx';
import { Button } from './ui/button.jsx';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { useAuth } from '@/context/AuthContext.jsx';
import { useLocation, useNavigate } from 'react-router-dom';

function AvatarCircle({}) {
  const { user, setUser, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar>
          <AvatarImage src="/Tailung.png" alt="Login" />
          <AvatarFallback>
            {user.username
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="flex flex-col">
        <DropdownMenuItem
          className="cursor-pointer bg-accent"
          onClick={() => navigate('/my-profile')}
        >
          My Profile
        </DropdownMenuItem>
        {/* //--------------------NEW SECTION-------------------- */}
        {user.role === 'member' && (
          <>
            <DropdownMenuItem
              className="cursor-pointer bg-accent"
              onClick={() => navigate('/my-membership')}
            >
              My Membership
            </DropdownMenuItem>
            {/* //--------------------NEW SECTION-------------------- */}
            <DropdownMenuItem
              className="cursor-pointer bg-accent"
              onClick={() => navigate('/my-bookings')}
            >
              My Booking
            </DropdownMenuItem>
          </>
        )}
        {/* //--------------------NEW SECTION-------------------- */}
        <DropdownMenuItem
          className="cursor-pointer bg-accent"
          onClick={() => {
            logout();
            navigate('/');
          }}
        >
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default AvatarCircle;
