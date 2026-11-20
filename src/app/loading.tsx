import { MainContainer } from "@/components/layout/MainContainer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <MainContainer className="space-y-6 py-section" role="status">
      <span className="sr-only">Loading page</span>
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-6 w-1/2" />
    </MainContainer>
  );
}
