import { useMembership } from '@/context/MembershipContext';
import { Spinner } from './ui/spinner';
import { useEffect, useState } from 'react';
import api from '@/api/axios';
import { useBooking } from '@/context/BookingContext';

const STATUS_STYLES = {
  completed: 'bg-green-500/10 text-green-500',
  cancelled: 'bg-red-500/10 text-red-500',
  upcoming: 'bg-slate-500/10 text-slate-500',
};

function BookingList({ status, emptyMessage }) {
  const { myBooking, isLoading, err, fetchMyBooking } = useBooking();
  const bookingFilter =
    myBooking?.filter((item) => item.status === status) || [];

  useEffect(() => {
    fetchMyBooking();
  }, []);

  if (isLoading) return <Spinner className="size-4" />;
  if (err) return <p>{err}</p>;

  if (!bookingFilter || bookingFilter.length === 0)
    return <p className="text-muted-foreground mt-3">{emptyMessage}</p>;

  return (
    <div>
      <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-2">
        {bookingFilter.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between rounded-lg mt-2 border
            p-4 bg-white transition-colors hover:bg-slate-100"
          >
            <div>
              <h3 className="font-semibold">{row.gymClass?.name}</h3>
              <div className="flex gap-1">
                <p className=""></p>
                <p>{new Date(row.gymClass?.startAt).toLocaleDateString()}</p>
              </div>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[row.status]}`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingList;
