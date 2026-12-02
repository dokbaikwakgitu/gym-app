import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BadgeCheck } from 'lucide-react';

function PlanCard({ plan }) {
  return (
    <div>
      <Card key={plan.id} className="flex flex-col h-full">
        <CardHeader>
          <CardTitle>{plan.name}</CardTitle>
          <CardDescription className="text-pretty">{plan.desc}</CardDescription>
          {plan.famAccess && (
            <CardAction variant="secondary">
              <Badge variant="secondary">
                <BadgeCheck />
                +1 Access
              </Badge>
            </CardAction>
          )}
          {plan.isFirstTimeOnly && (
            <CardAction variant="secondary">
              <Badge variant="secondary">
                <BadgeCheck />
                Free First Time
              </Badge>
            </CardAction>
          )}
        </CardHeader>
        <CardContent>
          <p>Price: {plan.price}</p>
          <p>Validity: {plan.durationDays}</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default PlanCard;
