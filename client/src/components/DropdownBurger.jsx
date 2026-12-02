import { DropdownMenuContent, DropdownMenuTrigger, DropdownMenu } from './ui/dropdown-menu.jsx';
import { Button } from './ui/button.jsx';
import { Menu, X } from 'lucide-react';
import Nav from './Nav.jsx';

function DropdownBurger({ isOpen, setIsOpen }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="h-7.5 sm:w-12 lg:hidden rounded-full"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open menu"
      >
        <Menu />
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <Nav className="flex flex-col gap-2 p-2 " />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default DropdownBurger;
