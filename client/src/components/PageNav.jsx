import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Button } from './ui/button.jsx';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Nav from './Nav.jsx';
import LoginDialog from '../pages/LoginDialog.jsx';
import AdminModeToggle from './AdminModeToggle.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import DropdownBurger from './DropdownBurger.jsx';
import AvatarCircle from './AvatarCircle.jsx';
import SignupDialog from '@/pages/SignupDialog.jsx';

function PageNav() {
  const [isOpen, setIsOpen] = useState(false);
  // const [isLoginOpen, setIsLoginOpen] = useState(false);

  const { user, setUser, isLoading, isLoginOpen, setIsLoginOpen } = useAuth();

  return (
    <nav className="flex items-center justify-between lg:justify-around bg-[#ad9405] p-2.5">
      <Logo className="h-7.5 sm:h-12.5" />
      <Nav className="items-center gap-16 hidden lg:flex" />

      <div className="flex items-center gap-3 cursor-pointer ">
        {/* //--------------------NEW SECTION-------------------- */}
        {!isLoading &&
          (user ? (
            <div className="flex gap-2">
              {user.role === 'admin' && <AdminModeToggle className="" />}
              <AvatarCircle />
            </div>
          ) : (
            <Button
              variant="default"
              className="lg:inline-flex  rounded-full cursor-pointer"
              onClick={() => setIsLoginOpen(true)}
            >
              Login
            </Button>
          ))}
        {/* //--------------------NEW SECTION-------------------- */}
        <DropdownBurger isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      {/* this is dialog. open, trigger the LoginDialog.jsx to open */}
      <LoginDialog
        open={isLoginOpen}
        onOpenChange={setIsLoginOpen}
        setUser={setUser}
      />
      <SignupDialog />
    </nav>
  );
}

export default PageNav;
