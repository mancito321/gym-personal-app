import Stack from "@mui/material/Stack";
import { Gallery } from "@/components/ui/Gallery";
import { AppCard } from "@/components/ui/AppCard";
import { AppText } from "@/components/ui/AppText";
import { DataSourceNotice } from "@/components/ui/DataSourceNotice";
import { messages } from "@/constants/messages";
import type { RoutineListItem } from "@/lib/schemas/routine.schema";

type PlanGalleryProps = {
  plans: RoutineListItem[];
  source?: "database" | "dummy";
};

export function PlanGallery({ plans, source }: PlanGalleryProps) {
  if (plans.length === 0) {
    return (
      <Stack spacing={2}>
        <DataSourceNotice source={source} />
        <AppText color="text.secondary">{messages.plans.empty}</AppText>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <DataSourceNotice source={source} />
      <Gallery>
        {plans.map((plan) => (
          <AppCard key={plan.id} href={`/plan/${plan.slug}`}>
            <AppText variant="h6" component="h2" gutterBottom>
              {plan.title}
            </AppText>
            {plan.summary ? (
              <AppText variant="body2" color="text.secondary">
                {plan.summary}
              </AppText>
            ) : null}
          </AppCard>
        ))}
      </Gallery>
    </Stack>
  );
}
