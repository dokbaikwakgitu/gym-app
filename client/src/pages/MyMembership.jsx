import { NavLink, Outlet } from 'react-router-dom';
import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import PageNav from '@/components/PageNav';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useState } from 'react';

function MyMembership() {
  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />
      <Section>
        <h1 className="text-3xl font-semibold tracking-tight pb-3 ">
          My Membership
        </h1>
        <ul className="flex gap-8 mt-2 font-extralight pb-3 border-b-3">
          <li>
            <NavLink
              to="now-active"
              className={({ isActive }) =>
                isActive ? 'p-4 border-b-5 border-b-gray-300 ' : 'p-4 '
              }
            >
              Active
            </NavLink>
          </li>
          <li>
            <NavLink
              to="expired"
              className={({ isActive }) =>
                isActive ? 'p-4 border-b-5 border-b-gray-300 ' : 'p-4 '
              }
            >
              Expired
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

export default MyMembership;
