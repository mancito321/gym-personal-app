import Stack from "@mui/material/Stack";
import { AppText } from "@/components/ui/AppText";
import { PlanGallery } from "@/components/plans/PlanGallery";
import { messages } from "@/constants/messages";
import { getRoutines } from "@/lib/api/routines";

export default async function HomePage() {
  const { data: plans, meta } = await getRoutines();

  return (
    <Stack spacing={4}>
      <Stack spacing={1}>
        <AppText variant="h3" component="h1">
          {messages.home.bannerTitle}
        </AppText>
        <AppText variant="body1" color="text.secondary">
          {messages.home.bannerBody}
        </AppText>
      </Stack>

      <PlanGallery plans={plans} source={meta?.source} />
    </Stack>
  );
}
