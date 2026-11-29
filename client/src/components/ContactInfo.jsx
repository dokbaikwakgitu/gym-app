import { Link } from 'react-router-dom';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Facebook } from '../components/ui/facebook';
import { Instagram } from '../components/ui/instagram';
import PhoneSvg from '../components/ui/phone';
import LocationSvg from '../components/ui/location-svg';
import EmailSvg from '../components/ui/email';

function ContactInfo() {
  return (
    <div className="flex flex-col p-6 gap-6 border-r-2">
      <div className="pb-4 border-b-2">
        <CardTitle>Are you new to Cat Gym?</CardTitle>
        <CardDescription>
          Check out our <strong>Faq</strong>.
        </CardDescription>
      </div>
      <div className="pb-4 border-b-2">
        <CardTitle>Find a location</CardTitle>
        <CardDescription>
          Find us at{' '}
          <Link to="/locate-us">
            <strong>Location</strong>
          </Link>
        </CardDescription>
      </div>

      <div className="pb-4 border-b-2">
        <CardTitle>Connect with us on social media</CardTitle>
        <div className="flex gap-2 mt-2">
          <Facebook className="w-5 h-5 grayscale " />
          <Instagram className="w-5 h-5 grayscale " />
        </div>
      </div>

      <div className="pb-4 space-y-2 border-b-2 md:border-0">
        <CardTitle>Bussines Information</CardTitle>
        <div className="flex gap-2">
          <PhoneSvg className="w-5 h-5 grayscale " />
          <p>+60 12-345 6789</p>
        </div>
        <div className="flex gap-2">
          <LocationSvg className="w-5 h-5 grayscale " />
          <p>Lot 12, Jalan Gong Badak, 21300 Kuala Nerus, Terengganu</p>
        </div>
        <div className="flex gap-2">
          <EmailSvg className="w-5 h-5 grayscale " />
          <p>catgym@mail.com</p>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;
