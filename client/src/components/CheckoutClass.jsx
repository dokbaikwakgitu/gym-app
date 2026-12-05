import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

function CheckoutClass({ isSubmit, page, buyClass, err }) {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <h1 className="text-lg font-semibold">{page?.name}</h1>
          <CardDescription>{page?.desc}</CardDescription>
        </CardHeader>

        {page && (
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium">{page.location?.name}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium">
                {new Date(page.startAt).toLocaleDateString()}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Time</span>
              <span className="font-medium">
                {new Date(page.startAt).toLocaleTimeString()}
              </span>
            </div>

            <div className="flex justify justify-between items-center ">
              <span className="font-semibold">Total</span>
              <span className="text-base font-bold">RM {page.price}</span>
            </div>

            <CardDescription className="text-red-500 text-xs">
              <p>Please note that this class is only available in</p>
              <strong>{page.location?.name}</strong>
            </CardDescription>
          </CardContent>
        )}

        <CardFooter>
          <Button
            className="w-full"
            onClick={() => buyClass()}
            disabled={isSubmit}
          >
            {isSubmit ? <Spinner className="" /> : 'Confirm & Pay'}
          </Button>
        </CardFooter>
      </Card>
      <p className="p-1 text-xs text-red-500 ">{err ? err : null}</p>
    </div>
  );
}

export default CheckoutClass;
