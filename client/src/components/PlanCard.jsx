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
import { Button } from './ui/button';
import { BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function PlanCard({ plan, renderCustomButtons }) {
  const navigate = useNavigate();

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
        <CardContent className="my-auto">
          <p>Price: {plan.price}</p>
          <p>Validity: {plan.durationDays}</p>
          <p>Quota:{plan.quota}</p>
        </CardContent>
        <CardFooter>
          {renderCustomButtons ? (
            renderCustomButtons(plan)
          ) : (
            <Button onClick={() => navigate('/checkout/plan/' + plan.id)}>
              View More
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

export default PlanCard;
