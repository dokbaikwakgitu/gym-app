import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

function ProfilePic({ me }) {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">My Profile</h1>
      <Avatar className="my-5 size-30">
        <AvatarImage></AvatarImage>
        <AvatarFallback className="text-5xl">
          {me?.username
            ?.split(/\s+/)
            .map((word) => word[0])
            .join('')}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col items-center mb-6">
        <p className="text-2xl">{me?.username}</p>
        <p>MEMBERSINCE {new Date(me?.createdAt).toLocaleDateString()}</p>
      </div>
    </>
  );
}

export default ProfilePic;
