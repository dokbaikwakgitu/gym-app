import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import api from '@/api/axios';
import InfoItem from './InfoItem';
import { useState } from 'react';
import { Dialog, DialogTrigger } from './ui/dialog';
import EditDialog from './EditDialog';

function ProfileCard({ me }) {
  const [err, setErr] = useState('');
  const [isEditOpen, setIsEditOpen] = useState(false);

  // async function editInformation() {
  //   try {
  //     setErr('');
  //     const res = await api.post('/me', info);
  //   } catch (error) {
  //     setErr(error.response?.data?.message);
  //   }
  // }

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex justify-between">
          <CardTitle className="text-xl font-bold mb-4">
            Account Information
          </CardTitle>
          <Button
            variant="outline"
            className="border-2 cursor-pointer rounded-2xl"
            onClick={() => setIsEditOpen(true)}
          >
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoItem label="Email Address" info={me?.email} />
            <InfoItem label="Mobile Number" info={me?.phone} />
            <InfoItem
              label="Emergency Contact"
              info={me?.emergencyContact ? me.emergencyContact : '-'}
            />
            <InfoItem label="User ID" info={me?.id} />
          </div>
        </CardContent>
      </Card>

      <EditDialog open={isEditOpen} onOpenChange={setIsEditOpen} />
    </>
  );
}
export default ProfileCard;
