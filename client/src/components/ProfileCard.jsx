import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function ProfileCard() {
  return (
    <Card className="w-full">
      <CardHeader className="flex justify-between">
        <CardTitle className="text-xl font-bold mb-4">
          Account Information
        </CardTitle>
        <Button
          variant="outline"
          className="border-2 cursor-pointer rounded-2xl"
        >
          Edit
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <CardDescription className="font-semibold">
              Email address:{' '}
            </CardDescription>
            <CardDescription>test@gmail.com</CardDescription>
          </div>
          <div>
            <CardDescription className="font-semibold">
              Mobile Number:{' '}
            </CardDescription>
            <CardDescription>90128734841923</CardDescription>
          </div>
          <div>
            <CardDescription className="font-semibold">
              Emergency Contact:
            </CardDescription>
            <CardDescription>1092834791203784</CardDescription>
          </div>
          <div>
            <CardDescription className="font-semibold">
              User ID:
            </CardDescription>
            <CardDescription>12-384-3</CardDescription>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProfileCard;
