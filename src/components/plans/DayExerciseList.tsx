"use client";

import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import { AppList } from "@/components/ui/AppList";
import { AppText } from "@/components/ui/AppText";
import { messages } from "@/constants/messages";
import type { DaySlot } from "@/lib/schemas/routine.schema";
import { useExercisePrefetch } from "@/hooks/useExercisePrefetch";
import { ExerciseDrawer } from "./ExerciseDrawer";
import { useState } from "react";

type DayExerciseListProps = {
  day: DaySlot;
};

function displayName(name: string): string {
  return name.replace(/-/g, " ");
}

export function DayExerciseList({ day }: DayExerciseListProps) {
  const { prefetch, load, getCached, evict } = useExercisePrefetch();
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const items = day.exerciseNames.map((name, index) => ({
    id: name,
    primary: `${index + 1}. ${displayName(name)}`,
    onClick: () => {
      setSelectedName(name);
      setOpen(true);
    },
    onMouseEnter: () => prefetch(name),
    onFocus: () => prefetch(name),
  }));

  return (
    <Stack spacing={2}>
      {day.comments ? (
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={0.5}>
            <AppText variant="subtitle2" component="h3">
              {messages.day.commentsLabel}
            </AppText>
            <AppText variant="body2" color="text.secondary">
              {day.comments}
            </AppText>
          </Stack>
        </Paper>
      ) : null}

      <AppText variant="h5" component="h2">
        {messages.day.exercisesTitle}
      </AppText>

      {day.subplanName ? (
        <Chip
          size="small"
          label={`${messages.day.subplanLabel}: ${displayName(day.subplanName)}`}
          onClick={() => {
            setSelectedName(day.subplanName!);
            setOpen(true);
          }}
          onMouseEnter={() => prefetch(day.subplanName!)}
          onFocus={() => prefetch(day.subplanName!)}
          sx={{ alignSelf: "flex-start", cursor: "pointer" }}
        />
      ) : null}

      <AppList
        items={items}
        empty={<AppText color="text.secondary">{messages.day.empty}</AppText>}
      />

      <ExerciseDrawer
        open={open}
        name={selectedName}
        onClose={() => setOpen(false)}
        load={load}
        getCached={getCached}
        evict={evict}
      />
    </Stack>
  );
}
