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
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <img src={posterUrl} alt={`${title} Poster`} />
      </CardContent>
      <CardFooter>
        <StarFilledIcon color="orange" />
        {rating}/5
      </CardFooter>
    </Card>
  );
}
