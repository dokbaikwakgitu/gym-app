import PageNav from '../components/PageNav';
import Footer from '../components/Footer';
import Section from '../components/Section';

import { Children, useEffect, useState } from 'react';
import api from '../api/axios';
import { Spinner } from '../components/ui/spinner';
import ClassCard from '../components/ClassCard';
import { useSearchParams } from 'react-router-dom';

function Classes() {
  const [classes, setClasses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [totalPages, setTotalPages] = useState(1);

  //deafult query params
  const page = Number(searchParams.get('page')) || 1;
  const isLadiesOnly = searchParams.get('isLadiesOnly') === 'true';
  const sort = searchParams.get('sort') || '-createdAt';

  useEffect(
    function () {
      async function fetchClasses() {
        try {
          setIsLoading(true);
          setError('');
          const res = await api.get('/classes', {
            params: { page, isLadiesOnly, sort },
          });
          setClasses(res.data.data.classes);
          setTotalPages(res.data.totalPages);
        } catch (err) {
          setError(
            err.response?.data?.message || 'There was an error loading data...',
          );
        } finally {
          setIsLoading(false);
        }
      }

      fetchClasses();
    },
    [page, isLadiesOnly, sort],
  );

  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  }

  return (
    <main className="min-h-screen flex flex-col bg-accent">
      <PageNav />
      <Section>
        <h1 className="text-3xl font-semibold tracking-tight">Classes</h1>
        <p className="mt-2 text-muted-foreground ">
          Collection of Classes Provided By our Gym.
        </p>
        {/* //--------------------NEW SECTION-------------------- */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              updateFilter('isLadiesOnly', isLadiesOnly ? '' : 'true')
            }
            className={`rounded-md border px-4 py-2 text-sm font-medium ${
              isLadiesOnly
                ? 'bg-primary text-primary-foreground'
                : 'bg-background'
            }`}
          >
            Ladies Only
          </button>

          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="-createdAt">Newest First</option>
            <option value="startAt">Upcoming Soonest</option>
          </select>
        </div>
        {/* //--------------------NEW SECTION-------------------- */}

        {isLoading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <Spinner className="size-12" />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {classes.map((card) => (
              <ClassCard card={card} key={card.id} />
            ))}
          </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
      </Section>

      <Footer />
    </main>
  );
}

export default Classes;
