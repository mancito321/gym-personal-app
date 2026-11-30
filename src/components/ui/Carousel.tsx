"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import NextLink from "next/link";
import { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

export type CarouselItem = {
  id: string;
  label: ReactNode;
  href?: string;
  selected?: boolean;
};

type CarouselProps = {
  items: CarouselItem[];
};

function LinkLabel({ label }: { label: ReactNode }) {
  const { pending } = useLinkStatus();
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
      {label}
      {pending ? <CircularProgress size={12} color="inherit" /> : null}
    </Box>
  );
}

/** Horizontal day/item strip with scroll. */
export function Carousel({ items }: CarouselProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        overflowX: "auto",
        py: 1,
        px: 0.5,
        scrollSnapType: "x mandatory",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {items.map((item) =>
        item.href ? (
          <Button
            key={item.id}
            component={NextLink}
            href={item.href}
            variant={item.selected ? "contained" : "outlined"}
            size="small"
            sx={{
              flex: "0 0 auto",
              scrollSnapAlign: "start",
              textTransform: "none",
              minWidth: 110,
            }}
          >
            <LinkLabel label={item.label} />
          </Button>
        ) : (
          <Button
            key={item.id}
            variant={item.selected ? "contained" : "outlined"}
            size="small"
            sx={{
              flex: "0 0 auto",
              scrollSnapAlign: "start",
              textTransform: "none",
              minWidth: 110,
            }}
          >
            {item.label}
          </Button>
        ),
      )}
    </Box>
  );
}
