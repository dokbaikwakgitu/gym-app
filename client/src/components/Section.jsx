import { cn } from '@/lib/utils';

function Section({ children, className }) {
  return (
    <section
      className={cn('mx-auto w-full max-w-5xl px-4 py-20 flex-1', className)}
    >
      {children}
    </section>
  );
}

export default Section;
