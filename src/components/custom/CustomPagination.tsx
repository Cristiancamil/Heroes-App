import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  totalPage: number;
  limit?: number;
}

export const CustomPagination = ({ totalPage, limit }: Props) => {
  const page = 1 as number;
  return (
    <div className="flex items-center justify-center space-x-2">
      <Button variant="outline" size="sm" disabled>
        <ChevronLeft className="h-4 w-4" />
        Anterior
      </Button>

      {Array.from({ length: totalPage }).map((_, index) => (
        <Button
          key={index}
          disabled={page === 1}
          variant={page === index + 1 ? "default" : "outline"}
          size="sm"
        >
          {index + 1}
        </Button>
      ))}

      <Button variant="outline" size="sm" disabled={page === totalPage}>
        Siguiente
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};
