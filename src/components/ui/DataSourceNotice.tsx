import Alert from "@mui/material/Alert";
import { messages } from "@/constants/messages";

type DataSourceNoticeProps = {
  source?: "database" | "dummy";
};

export function DataSourceNotice({ source }: DataSourceNoticeProps) {
  if (source !== "dummy") return null;

  return (
    <Alert severity="info" sx={{ mb: 0 }}>
      {messages.data.dummyNotice}
    </Alert>
  );
}
