import PageNav from '../components/PageNav';
import Footer from '../components/Footer';
import Section from '../components/Section';
import LocationCard from '../components/LocationCard';
import { use, useEffect, useState } from 'react';
import api from '../api/axios';
import { useLocation } from '@/context/LocationContext';

function Location() {
  //locs,location,setLocs
  const { locs, location, setLocation } = useLocation();

  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />

      <Section>
        <h1 className="text-3xl font-semibold tracking-tight">Locate Us</h1>
        <p className="mt-2 text-muted-foreground">Our gym locations.</p>
        <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {locs.map((item) => (
            <LocationCard
              item={item}
              key={item.id}
              setLocation={setLocation}
              location={location}
            />
          ))}
        </div>
        <div className="mt-8 rounded-xl overflow-hidden border">
          {locs.length > 0 && (
            <iframe
              key={location.id}
              title={location.name}
              width="100%"
              height="350"
              loading="lazy"
              src={`https://www.google.com/maps?q=${location.latitude},${location.longitude}&z=15&output=embed`}
            ></iframe>
          )}
        </div>
      </Section>
      <Footer />
    </main>
  );
}

export default Location;
