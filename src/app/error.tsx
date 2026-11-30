"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useRouter } from "next/navigation";
import { messages } from "@/constants/messages";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);
  const router = useRouter();

  const message =
    error.message.includes("timed out") || error.name === "TIMEOUT"
      ? messages.errors.timeout
      : messages.errors.loadFailed;

  return (
    <Stack spacing={2} sx={{ py: 4 }}>
      <Alert severity="error">{message}</Alert>
      <Button
        variant="outlined"
        onClick={() => {
          router.refresh();
          reset();
        }}
      >
        {messages.errors.retry}
      </Button>
    </Stack>
  );
}
