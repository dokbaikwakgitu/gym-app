import { Routes, Route } from 'react-router-dom';
import LoginDialog from './pages/LoginDialog.jsx';
import HomePage from './pages/HomePage.jsx';
import Classes from './pages/Classes.jsx';
import Pricing from './pages/Pricing.jsx';
import Location from './pages/Location.jsx';
import Contact from './pages/Contact.jsx';
import api from './api/axios.js';
import { useState } from 'react';
import { AuthProvider } from './context/AuthContext.jsx';
import MyMembership from './pages/MyMembership.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { Navigate } from 'react-router-dom';
import MembershipList from './components/MembershipList.jsx';
import { MembershipProvider } from './context/MembershipContext.jsx';
import Checkout from './pages/Checkout.jsx';
import MyProfile from './pages/MyProfile.jsx';
import MyBooking from './pages/MyBooking.jsx';
import BookingList from './components/BookingList.jsx';
import BookingProvider from './context/BookingContext.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminPlans from './pages/admin/AdminPlans.jsx';
import AppLayout from './pages/admin/AdminLayout.jsx';
import AdminClasses from './pages/admin/AdminClasses.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import ProtectedAdminRoute from './components/ProtectedAdminRoute.jsx';
import LocationProvider from './context/LocationContext.jsx';
import PlanProvider from './context/PlanContext.jsx';

function App() {
  return (
    <AuthProvider>
      <PlanProvider>
        <LocationProvider>
          <MembershipProvider>
            <BookingProvider>
              {/* //--------------------OPENER-------------------- */}
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/classes" element={<Classes />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/locate-us" element={<Location />} />
                <Route path="/contact-us" element={<Contact />} />
                <Route path="/my-profile" element={<MyProfile />} />
                {/* //--------------------mymembership-------------------- */}
                <Route
                  path="/my-membership"
                  element={
                    <ProtectedRoute>
                      <MyMembership />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate replace to="now-active" />} />
                  <Route
                    path="now-active"
                    element={
                      <MembershipList
                        status="active"
                        emptyMessage="No active memberships."
                      />
                    }
                  />
                  <Route
                    path="expired"
                    element={
                      <MembershipList
                        status="expired"
                        emptyMessage="No expired memberships."
                      />
                    }
                  />
                  <Route
                    path="cancelled"
                    element={
                      <MembershipList
                        status="cancelled"
                        emptyMessage="No cancelled memberships."
                      />
                    }
                  />
                </Route>
                {/* //--------------------My Booking-------------------- */}
                <Route
                  path="/my-bookings"
                  element={
                    <ProtectedRoute>
                      <MyBooking />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate replace to="upcoming" />} />
                  <Route
                    path="upcoming"
                    element={
                      <BookingList
                        status="upcoming"
                        emptyMessage="No Upcoming Class."
                      />
                    }
                  />
                  <Route
                    path="completed"
                    element={
                      <BookingList
                        status="completed"
                        emptyMessage="No Completed Class."
                      />
                    }
                  />
                  <Route
                    path="cancelled"
                    element={
                      <BookingList
                        status="cancelled"
                        emptyMessage="No Cancelled Class."
                      />
                    }
                  />
                </Route>
                {/* //--------------------cHECKOUT-------------------- */}
                <Route
                  path="/checkout/:type/:id"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<h1>404 — page not found</h1>} />
                {/* //--------------------adminRoute-------------------- */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedAdminRoute>
                      <AdminLayout />
                    </ProtectedAdminRoute>
                  }
                >
                  <Route index element={<Navigate replace to="dashboard" />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="classes" element={<AdminClasses />} />
                  <Route path="memberships" element={<AdminPlans />} />
                </Route>
                {/* //--------------------CLOSER-------------------- */}
              </Routes>
            </BookingProvider>
          </MembershipProvider>
        </LocationProvider>
      </PlanProvider>
    </AuthProvider>
  );
}

export default App;
