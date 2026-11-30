"use client";

import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Link from "@mui/material/Link";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useEffect, useState } from "react";
import { AppText } from "@/components/ui/AppText";
import { messages } from "@/constants/messages";
import { ApiClientError } from "@/lib/api/client";
import { exerciseGoogleSearchUrl } from "@/lib/api/routines";
import { useElapsedStage } from "@/hooks/useElapsedStage";
import type { ExerciseResponse } from "@/lib/schemas/exercise.schema";

type ExerciseDrawerProps = {
  open: boolean;
  name: string | null;
  onClose: () => void;
  load: (name: string) => Promise<ExerciseResponse>;
  getCached: (name: string) => ExerciseResponse | undefined;
  evict: (name: string) => void;
};

function displayName(name: string): string {
  return name.replace(/-/g, " ");
}

function errorMessage(error: unknown): string {
  if (error instanceof ApiClientError) {
    if (error.code === "TIMEOUT") return messages.errors.timeout;
    if (error.code === "NETWORK") return messages.errors.network;
    if (error.code === "RATE_LIMITED") return messages.errors.rateLimited;
  }
  return messages.exercise.error;
}

export function ExerciseDrawer({
  open,
  name,
  onClose,
  load,
  getCached,
  evict,
}: ExerciseDrawerProps) {
  const [fetched, setFetched] = useState<{
    name: string;
    data: ExerciseResponse;
  } | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const cached = open && name ? getCached(name) : undefined;
  const data =
    fetched && name && fetched.name === name ? fetched.data : (cached ?? null);
  const showLoading = Boolean(open && name && !data && !error && (loading || !cached));
  const stage = useElapsedStage(showLoading);

  useEffect(() => {
    if (!open || !name) return;
    if (getCached(name)) return;

    let cancelled = false;

    void Promise.resolve().then(() => {
      if (cancelled) return;
      setLoading(true);
      setError(null);
      setFetched(null);

      load(name)
        .then((result) => {
          if (!cancelled) {
            setFetched({ name, data: result });
            setLoading(false);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err);
            setLoading(false);
          }
        });
    });

    return () => {
      cancelled = true;
    };
  }, [open, name, load, getCached, retryKey]);

  function handleRetry() {
    if (!name) return;
    evict(name);
    setError(null);
    setFetched(null);
    setRetryKey((k) => k + 1);
  }

  const statusText =
    stage === "timeout"
      ? messages.loading.timeout
      : stage === "slow"
        ? messages.loading.slow
        : messages.exercise.loading;

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: { xs: "100vw", sm: 400 },
          maxWidth: "100vw",
          p: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
        role="dialog"
        aria-label={name ? displayName(name) : messages.exercise.loading}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
          <Box sx={{ flex: 1 }}>
            <AppText variant="h6" component="h2">
              {name ? displayName(name) : messages.exercise.loading}
            </AppText>
            {name ? (
              <Link
                href={exerciseGoogleSearchUrl(name)}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.5,
                }}
              >
                {messages.exercise.openInNewTab}
                <OpenInNewIcon fontSize="inherit" />
              </Link>
            ) : null}
          </Box>
          <IconButton onClick={onClose} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </Stack>

        {showLoading ? (
          <Stack spacing={1.5} role="status" aria-live="polite">
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="rounded" height={64} />
            <Skeleton variant="text" width="30%" />
            <Skeleton variant="rounded" height={96} />
            <AppText variant="body2" color="text.secondary">
              {statusText}
            </AppText>
            {stage === "timeout" ? (
              <Button variant="outlined" onClick={handleRetry}>
                {messages.exercise.retry}
              </Button>
            ) : null}
          </Stack>
        ) : null}

        {error && !data ? (
          <Stack spacing={1.5}>
            <Alert severity="error">{errorMessage(error)}</Alert>
            <Button variant="outlined" onClick={handleRetry}>
              {messages.exercise.retry}
            </Button>
          </Stack>
        ) : null}

        {data?.type === "exercise" ? (
          <Stack spacing={2}>
            {data.description ? (
              <Stack spacing={0.5}>
                <AppText variant="subtitle2" component="h3">
                  {messages.exercise.description}
                </AppText>
                <AppText variant="body2" color="text.secondary">
                  {data.description}
                </AppText>
              </Stack>
            ) : null}
            {data.howTo ? (
              <Stack spacing={0.5}>
                <AppText variant="subtitle2" component="h3">
                  {messages.exercise.howTo}
                </AppText>
                <AppText variant="body2" color="text.secondary">
                  {data.howTo}
                </AppText>
              </Stack>
            ) : null}
          </Stack>
        ) : null}

        {data?.type === "subplan" ? (
          <Stack spacing={2}>
            {data.comments ? (
              <Stack spacing={0.5}>
                <AppText variant="subtitle2" component="h3">
                  {messages.exercise.comments}
                </AppText>
                <AppText variant="body2" color="text.secondary">
                  {data.comments}
                </AppText>
              </Stack>
            ) : null}
            {data.exercises && data.exercises.length > 0 ? (
              <Stack spacing={0.5}>
                <AppText variant="subtitle2" component="h3">
                  {messages.exercise.childExercises}
                </AppText>
                <Box component="ul" sx={{ m: 0, pl: 2 }}>
                  {data.exercises.map((child) => (
                    <li key={child}>
                      <AppText variant="body2" component="span">
                        {displayName(child)}
                      </AppText>
                    </li>
                  ))}
                </Box>
              </Stack>
            ) : null}
          </Stack>
        ) : null}
      </Box>
    </Drawer>
  );
}
