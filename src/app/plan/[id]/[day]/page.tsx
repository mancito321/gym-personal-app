import Stack from "@mui/material/Stack";
import { notFound } from "next/navigation";
import { AppText } from "@/components/ui/AppText";
import { DayCarousel } from "@/components/plans/DayCarousel";
import { DayExerciseList } from "@/components/plans/DayExerciseList";
import { PlanBreadcrumbs } from "@/components/plans/PlanBreadcrumbs";
import { DataSourceNotice } from "@/components/ui/DataSourceNotice";
import { getRoutine } from "@/lib/api/routines";
import { ApiClientError } from "@/lib/api/client";
import { formatWeekdayLabel, parseWeekdayParam } from "@/lib/plans/weekday";

type DayPageProps = {
  params: Promise<{ id: string; day: string }>;
};

export async function generateMetadata({ params }: DayPageProps) {
  const { id, day } = await params;
  const weekday = parseWeekdayParam(day);
  if (!weekday) return { title: "Day" };

  try {
    const { data } = await getRoutine(id);
    return {
      title: `${formatWeekdayLabel(weekday)} · ${data.title}`,
    };
  } catch {
    return { title: formatWeekdayLabel(weekday) };
  }
}

export default async function DayPage({ params }: DayPageProps) {
  const { id, day } = await params;
  const weekday = parseWeekdayParam(day);
  if (!weekday) notFound();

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

  const daySlot = plan.days[weekday];
  if (!daySlot) notFound();

  return (
    <Stack spacing={3}>
      <DataSourceNotice source={source} />
      <PlanBreadcrumbs
        planSlug={plan.slug}
        planTitle={plan.title}
        dayLabel={formatWeekdayLabel(weekday)}
      />

      <AppText variant="h4" component="h1">
        {formatWeekdayLabel(weekday)}
      </AppText>

      <DayCarousel
        planSlug={plan.slug}
        days={plan.days}
        selectedDay={weekday}
      />

      <DayExerciseList day={daySlot} />
    </Stack>
  );
}
