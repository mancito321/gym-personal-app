import { DayDetailSkeleton, PendingState } from "@/components/ui/PendingState";

export default function Loading() {
  return <PendingState skeleton={<DayDetailSkeleton />} />;
}
