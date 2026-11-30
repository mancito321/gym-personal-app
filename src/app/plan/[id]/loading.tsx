import { PendingState, PlanDetailSkeleton } from "@/components/ui/PendingState";

export default function Loading() {
  return <PendingState skeleton={<PlanDetailSkeleton />} />;
}
