import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '../components/ui/card';
import { Button } from '@/components/ui/button';

function ClassCard({ card }) {
  return (
    <Card className="flex flex-col  h-full">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">{card.name}</CardTitle>
      </CardHeader>
      {/* //--------------------NEW SECTION-------------------- */}
      <CardContent className="mt-auto">
        <div className="flex gap-1 mt-auto">
          <CardDescription className="font-semibold text-gray-600">
            Instructor:
          </CardDescription>
          <CardDescription>{card.instructorName}</CardDescription>
        </div>
        <CardDescription>{card.desc || 'No Description'}</CardDescription>
      </CardContent>
      <CardContent className="grid grid-cols-2 ">
        <p>Duration: {card.durationMinutes} min</p>
        <div className="flex ">
          <p className="font-">Remaining:</p>
          <p className="text-red-400">
            {card.capacity - card._count.bookings}{' '}
          </p>
          <p>/{card.capacity} </p>
        </div>
        <p>Price: Rm {card.price}</p>
        <p>Date: {new Date(card.startAt).toLocaleDateString()}</p>
        <p>Time: {new Date(card.startAt).toLocaleTimeString()}</p>
      </CardContent>
      <CardFooter className="border-0 ">
        <Button className="flex flex-1">View More</Button>
      </CardFooter>
    </Card>
  );
}

export default ClassCard;
