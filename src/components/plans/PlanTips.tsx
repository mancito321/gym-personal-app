import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Stack from "@mui/material/Stack";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { AppText } from "@/components/ui/AppText";
import { messages } from "@/constants/messages";
import type { Tips } from "@/lib/schemas/routine.schema";

type PlanTipsProps = {
  tips: Tips;
};

const TIP_ENTRIES: { key: keyof Tips; title: string }[] = [
  { key: "comments", title: messages.plans.tipsComments },
  { key: "diet", title: messages.plans.tipsDiet },
  { key: "progressionHandling", title: messages.plans.tipsProgression },
  { key: "importantNotes", title: messages.plans.tipsImportant },
];

export function PlanTips({ tips }: PlanTipsProps) {
  const entries = TIP_ENTRIES.filter((entry) => Boolean(tips[entry.key]));

  if (entries.length === 0) return null;

  return (
    <Stack spacing={1}>
      <AppText variant="h5" component="h2">
        {messages.plans.tipsTitle}
      </AppText>
      {entries.map((entry, index) => (
        <Accordion
          key={entry.key}
          disableGutters
          elevation={0}
          defaultExpanded={index === 0}
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 1,
            "&:before": { display: "none" },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <AppText variant="subtitle2" component="span">
              {entry.title}
            </AppText>
          </AccordionSummary>
          <AccordionDetails>
            <AppText variant="body2" color="text.secondary">
              {tips[entry.key]}
            </AppText>
          </AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  );
}
