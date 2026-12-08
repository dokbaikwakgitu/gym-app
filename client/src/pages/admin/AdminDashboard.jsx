import Section from '@/components/Section';

function AdminDashboard() {
  const STATS = [
    { id: 1, title: 'Active Members', value: '142', change: '+12% this month' },
    {
      id: 2,
      title: 'Monthly Revenue',
      value: 'RM 18,450',
      change: '+8% vs last month',
    },
    { id: 3, title: "Today's Bookings", value: '38', change: '4 classes full' },
  ];

  return (
    <Section>
      {/* 1. Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="text-sm text-slate-500 mb">
          Welcome back! Here is what is happening at the gym today.
        </p>
      </div>

      {/* 2. KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.id}
            className="rounded-xl border bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{stat.title}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-emerald-600">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* 3. Next up: Chart + Recent Bookings Table */}
    </Section>
  );
}

export default AdminDashboard;
