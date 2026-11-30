import Stack from "@mui/material/Stack";
import { notFound } from "next/navigation";
import { AppText } from "@/components/ui/AppText";
import { PlanTips } from "@/components/plans/PlanTips";
import { DayCarousel } from "@/components/plans/DayCarousel";
import { DataSourceNotice } from "@/components/ui/DataSourceNotice";
import { getRoutine } from "@/lib/api/routines";
import { ApiClientError } from "@/lib/api/client";

type PlanPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PlanPageProps) {
  const { id } = await params;
  try {
    const { data } = await getRoutine(id);
    return { title: data.title };
  } catch {
    return { title: "Plan" };
  }
}

export default async function PlanPage({ params }: PlanPageProps) {
  const { id } = await params;

  let plan;
  let source: "database" | "dummy" | undefined;
  try {
    const result = await getRoutine(id);
    plan = result.data;
    source = result.meta?.source;
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return (
    <Stack spacing={3}>
      <DataSourceNotice source={source} />
      <AppText variant="h4" component="h1">
        {plan.title}
      </AppText>
      {plan.summary ? (
        <AppText variant="body1" color="text.secondary">
          {plan.summary}
        </AppText>
      ) : null}
      <PlanTips tips={plan.tips} />
      <DayCarousel planSlug={plan.slug} days={plan.days} />
    </Stack>
  );
}
