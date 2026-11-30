"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { messages } from "@/constants/messages";
import { useElapsedStage } from "@/hooks/useElapsedStage";
import { AppText } from "./AppText";

type PendingStateProps = {
  /** Optional skeleton shown above the status message. */
  skeleton?: ReactNode;
  label?: string;
};

export function PendingState({ skeleton, label }: PendingStateProps) {
  const stage = useElapsedStage(true);
  const router = useRouter();

  const statusText =
    stage === "timeout"
      ? messages.loading.timeout
      : stage === "slow"
        ? messages.loading.slow
        : (label ?? messages.loading.default);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 6,
        width: "100%",
      }}
      role="status"
      aria-live="polite"
    >
      {skeleton ?? <CircularProgress size={32} />}
      <AppText color="text.secondary" variant="body2">
        {statusText}
      </AppText>
      {stage === "timeout" ? (
        <Button variant="outlined" onClick={() => router.refresh()}>
          {messages.errors.retry}
        </Button>
      ) : null}
    </Box>
  );
}

export function GallerySkeleton() {
  return (
    <Stack
      direction="row"
      useFlexGap
      spacing={2}
      sx={{ flexWrap: "wrap", justifyContent: "center", width: "100%" }}
    >
      {[0, 1, 2].map((i) => (
        <Skeleton
          key={i}
          variant="rounded"
          height={120}
          sx={{ flex: "1 1 260px", maxWidth: 360, minWidth: 240 }}
        />
      ))}
    </Stack>
  );
}

export function PlanDetailSkeleton() {
  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <Skeleton variant="text" width="40%" height={40} />
      <Skeleton variant="rounded" height={80} />
      <Stack direction="row" spacing={1}>
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" width={110} height={36} />
        ))}
      </Stack>
    </Stack>
  );
}

export function DayDetailSkeleton() {
  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <Skeleton variant="text" width="30%" height={28} />
      <Skeleton variant="text" width="50%" height={40} />
      <Stack direction="row" spacing={1}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} variant="rounded" width={110} height={36} />
        ))}
      </Stack>
      {[0, 1, 2, 3, 4].map((i) => (
        <Skeleton key={i} variant="rounded" height={48} />
      ))}
    </Stack>
  );
}
