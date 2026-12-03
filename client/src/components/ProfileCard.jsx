import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import InfoItem from './InfoItem';

function ProfileCard({ user }) {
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CardContent className="space-y-4">
            <InfoItem label="Email Address" info={user.email} />
            <InfoItem label="Mobile Number" info={user.phone} />
            <InfoItem label="Emergency Contact" info={user.emergency} />
            <InfoItem label="User ID" info={user.id} />
          </CardContent>
        </div>
      </CardHeader>
    </Card>
  );
}
export default ProfileCard;
