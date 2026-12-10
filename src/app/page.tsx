import { PageTransition } from "@/components/custom/page-transition";
import HomepageView from "@/view/home";

export const dynamic = "force-static";

export default function Page() {
  return (
    <PageTransition>
      <HomepageView />
    </PageTransition>
  );
}
