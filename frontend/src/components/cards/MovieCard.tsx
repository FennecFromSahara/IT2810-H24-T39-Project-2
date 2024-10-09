import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StarFilledIcon } from "@radix-ui/react-icons";

interface MovieCardProps {
  title: string;
  rating: number;
  posterUrl: string;
}

export default function MovieCard({
  title,
  rating,
  posterUrl,
}: MovieCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-gray-300 w-full h-64 flex items-center justify-center">
          temporary poster for poster {posterUrl}
        </div>
        {/* <img src={posterUrl} alt={`${title} Poster`} /> */}
      </CardContent>
      <CardFooter>
        <StarFilledIcon color="orange" />
        {rating}/5
      </CardFooter>
    </Card>
  );
}
