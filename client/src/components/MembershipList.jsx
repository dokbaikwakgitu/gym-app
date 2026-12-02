import { useMembership } from '@/context/MembershipContext';
import { Spinner } from './ui/spinner';

const STATUS_STYLES = {
  active: 'bg-green-500/10 text-green-500',
  cancelled: 'bg-red-500/10 text-red-500',
  expired: 'bg-slate-500/10 text-slate-500',
};

function MembershipList({ status, emptyMessage = 'No membership found.' }) {
  const { isLoading, myMember, err } = useMembership();
  const membershipFilter =
    myMember?.filter((item) => item.status === status) || [];

  if (isLoading) return <Spinner className="size-4" />;
  if (err) return <p>{err}</p>;

  if (!membershipFilter || membershipFilter.length === 0)
    return <p className="text-muted-foreground mt-3">{emptyMessage}</p>;

  return (
    <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-2">
      {membershipFilter.map((row) => (
        <div
          key={row.id}
          className="flex items-center justify-between rounded-lg mt-2 border p-4
          bg-white transition-colors hover:bg-slate-100"
        >
          <div>
            <h3 className="font-semibold">{row.plan?.name}</h3>
            <p className="text-sm text-muted-foreground">
              Expires: {new Date(row.endDate).toLocaleDateString()}
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[row.status]}`}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default MembershipList;
