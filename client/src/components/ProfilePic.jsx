import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

function ProfilePic() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">My Profile</h1>
      <Avatar className="my-5 size-30">
        <AvatarImage></AvatarImage>
        <AvatarFallback className="text-4xl">T</AvatarFallback>
      </Avatar>
      <div className="flex flex-col items-center mb-6">
        <p className="text-2xl">TESTUSER</p>
        <p>MEMBERSINCE:5/11/2024</p>
      </div>
    </>
  );
}

export default ProfilePic;
