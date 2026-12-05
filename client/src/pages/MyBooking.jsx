import PageNav from '@/components/PageNav';
import Section from '@/components/Section';
import { NavLink } from 'react-router-dom';
import Footer from '@/components/Footer';
import { Outlet } from 'react-router-dom';

function MyBooking({ isActive }) {
  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />
      <Section>
        <h1 className="text-3xl font-semibold tracking-tight pb-3 ">
          My Booking
        </h1>
        <ul className="flex gap-8 mt-2 font-extralight pb-3 border-b-3">
          <li>
            <NavLink
              to="upcoming"
              className={({ isActive }) =>
                isActive ? 'p-4 border-b-5 border-b-gray-300 ' : 'p-4 '
              }
            >
              Upcoming
            </NavLink>
          </li>
          <li>
            <NavLink
              to="completed"
              className={({ isActive }) =>
                isActive ? 'p-4 border-b-5 border-b-gray-300 ' : 'p-4 '
              }
            >
              Completed
            </NavLink>
          </li>
          <li>
            <NavLink
              to="cancelled"
              className={({ isActive }) =>
                isActive ? 'p-4 border-b-5 border-b-gray-300 ' : 'p-4 '
              }
            >
              Cancelled
            </NavLink>
          </li>
        </ul>
        <Outlet />
      </Section>

      <Footer />
    </main>
  );
}

export default MyBooking;
