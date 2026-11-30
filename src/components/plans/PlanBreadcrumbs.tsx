"use client";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import NextLink from "next/link";
import { AppText } from "@/components/ui/AppText";
import { messages } from "@/constants/messages";

type PlanBreadcrumbsProps = {
  planSlug: string;
  planTitle: string;
  dayLabel: string;
};

export function PlanBreadcrumbs({
  planSlug,
  planTitle,
  dayLabel,
}: PlanBreadcrumbsProps) {
  return (
    <Breadcrumbs aria-label="breadcrumb">
      <Link component={NextLink} href="/plans" underline="hover" color="inherit">
        {messages.nav.plans}
      </Link>
      <Link
        component={NextLink}
        href={`/plan/${planSlug}`}
        underline="hover"
        color="inherit"
      >
        {planTitle}
      </Link>
      <AppText color="text.primary" variant="body2" component="span">
        {dayLabel}
      </AppText>
    </Breadcrumbs>
  );
}
