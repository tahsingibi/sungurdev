import { L } from "@/components/custom/localized";
import { formatDate } from "@/lib/i18n";
import settings from "@/lib/settings";

export function PostMeta({ date, category }: { date: string; category: string }) {
  const label = settings.categories[category];

  return (
    <span className="post-meta">
      <time dateTime={date}>
        <L en={formatDate(date, "en")} tr={formatDate(date, "tr")} />
      </time>
      <L className="post-category" en={label?.en ?? category} tr={label?.tr} />
    </span>
  );
}
