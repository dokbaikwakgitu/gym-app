import PlanCard from '@/components/PlanCard';

function PlanSection({ id, title, plans, renderCustomButtons }) {
  return (
    <>
      <section id={id}>
        <h1 className="text-2xl mt-3 mb-2">{title}</h1>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {plans.map((item) => (
            <PlanCard
              key={item.id}
              plan={item}
              renderCustomButtons={renderCustomButtons}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default PlanSection;

