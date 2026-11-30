"use client";

import MuiCard from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import NextLink from "next/link";
import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

type AppCardProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
};

function CardPendingIndicator() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <Box
      sx={{
        position: "absolute",
        top: 8,
        right: 8,
        display: "flex",
      }}
    >
      <CircularProgress size={16} />
    </Box>
  );
}

export function AppCard({ children, href, onClick, className }: AppCardProps) {
  const content = (
    <CardContent sx={{ position: "relative" }}>
      {href ? <CardPendingIndicator /> : null}
      {children}
    </CardContent>
  );

  if (href) {
    return (
      <MuiCard className={className} variant="outlined" sx={{ height: "100%" }}>
        <CardActionArea
          component={NextLink}
          href={href}
          sx={{ height: "100%" }}
        >
          {content}
        </CardActionArea>
      </MuiCard>
    );
  }

  return (
    <MuiCard
      className={className}
      variant="outlined"
      onClick={onClick}
      sx={{ height: "100%", cursor: onClick ? "pointer" : undefined }}
    >
      {content}
    </MuiCard>
  );
}
