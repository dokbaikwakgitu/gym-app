import { CardDescription } from '@/components/ui/card';

function InfoItem({ label, info }) {
  return (
    <div>
      <CardDescription className="font-semibold">{label}</CardDescription>
      <CardDescription>{info}</CardDescription>
    </div>
  );
}

export default InfoItem;
