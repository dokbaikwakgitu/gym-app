import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { Button } from './ui/button.jsx';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import Nav from './Nav.jsx';
import { reviews } from './Reviews.jsx'; //might fetch from database... maybe ...probably
import LoginDialog from '../pages/LoginDialog.jsx';
import {
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenu,
} from './ui/dropdown-menu.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

function PageNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const { user, setUser, isLoading, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between lg:justify-around bg-[#ad9405] p-2.5">
      <Logo className="h-7.5 sm:h-12.5" />
      <Nav className="items-center gap-16 hidden lg:flex" />

      <div className="flex items-center gap-1 cursor-pointer ">
        {!isLoading &&
          (user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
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
                <Button
                  onClick={() => logout()}
                  variant="secondary"
                  className="cursor-pointer bg-accent"
                >
                  Sign Out
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="default"
              className="lg:inline-flex  rounded-full"
              onClick={() => setIsLoginOpen(true)}
            >
              Login
            </Button>
          ))}
        {/* this is the burger */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              className="h-7.5 sm:w-12 lg:hidden rounded-full"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <Nav className="flex flex-col gap-2 p-2 " />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* this is dialog. open, trigger the LoginDialog.jsx to open */}
      <LoginDialog
        open={isLoginOpen}
        onOpenChange={setIsLoginOpen}
        setUser={setUser}
      />
    </nav>
  );
}

export default PageNav;
