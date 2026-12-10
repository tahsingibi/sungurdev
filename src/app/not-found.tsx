import { PageTransition } from "@/components/custom/page-transition";
import type { Metadata } from "next";
import NotFoundView from "@/view/not-found";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <PageTransition>
      <NotFoundView />
    </PageTransition>
  );
}
