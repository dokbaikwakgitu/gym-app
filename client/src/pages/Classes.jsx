import PageNav from '../components/PageNav';
import Footer from '../components/Footer';
import Section from '../components/Section';
import { Button } from '@/components/ui/button';
import { Children, useEffect, useState } from 'react';
import api from '../api/axios';
import { Spinner } from '../components/ui/spinner';
import ClassCard from '../components/ClassCard';
import { useSearchParams } from 'react-router-dom';
import { useClasses } from '@/hooks/useClasses';

function Classes() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;
  const isLadiesOnly = searchParams.get('isLadiesOnly') === 'true';
  const sort = searchParams.get('sort') || '-createdAt';

  const { classes, totalPages, isLoading, error } = useClasses({
    page,
    isLadiesOnly,
    sort,
  });
  // const [classes, setClasses] = useState([]);
  // const [isLoading, setIsLoading] = useState(false);
  // const [error, setError] = useState('');
  // const [totalPages, setTotalPages] = useState(1);

  //default query params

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

  function goToPage(newPage) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(newPage));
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
            className={`rounded-xl border px-4 py-2 text-sm font-medium shadow-sm cursor-pointer ${
              isLadiesOnly
                ? 'bg-primary text-primary-foreground'
                : 'bg-background '
            }`}
          >
            Ladies Only
          </button>

          <select
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="rounded-xl border bg-background px-3 py-2 text-sm shadow-sm"
          >
            <option value="-createdAt">Newest</option>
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
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
            className="shadow-sm"
          >
            Previous
          </Button>

          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
            className="shadow-sm"
          >
            Next
          </Button>
        </div>
      </Section>

      <Footer />
    </main>
  );
}

export default Classes;
