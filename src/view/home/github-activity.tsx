import type { Activity } from "@/components/contribution-graph";
import { L } from "@/components/custom/localized";
import { getCachedContributions } from "@/lib/get-cached-contributions";
import type { CSSProperties } from "react";
import { formatDate, type Localized } from "@/lib/i18n";
import type { HomeCopy } from "@/types/settings";

/** Weeks shown on narrow screens, so cells keep a readable size. */
const MOBILE_WEEKS = 26;

function toWeeks(days: Activity[]) {
  if (!days.length) return [];
  // Pad the first week so every column starts on Sunday, like GitHub.
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Activity | null)[] = [...Array(offset).fill(null), ...days];
  const weeks: (Activity | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export async function GitHubActivity({ username, profileUrl, copy }: { username: string; profileUrl: string; copy: Localized<HomeCopy> }) {
  const days = await getCachedContributions(username);
  const weeks = toWeeks(days);
  if (!weeks.length) return null;

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const firstMobileWeek = Math.max(0, weeks.length - MOBILE_WEEKS);
  // A month label sits on the first week whose first day is in a new month.
  const monthOf = (week: (Activity | null)[]) => week.find(Boolean)?.date.slice(0, 7);
  const months = weeks.flatMap((week, index) => {
    const month = monthOf(week);
    if (!month || (index > 0 && month === monthOf(weeks[index - 1]))) return [];
    // Skip a label that would collide with the next month's.
    if (index === 0 && weeks[2] && monthOf(weeks[2]) !== month) return [];
    return [{ index, date: `${month}-01` }];
  });

  return (
    <section className="home-section" aria-labelledby="home-activity">
      <div className="section-head">
        <h2 id="home-activity" className="section-label">
          <L en={copy.en.activity} tr={copy.tr.activity} />
        </h2>
        <a className="section-more" href={profileUrl} target="_blank" rel="noreferrer">
          @{username} <span aria-hidden="true">-&gt;</span>
        </a>
      </div>
      <div className="activity-card" style={{ "--weeks": weeks.length, "--mobile-start": firstMobileWeek } as CSSProperties}>
        <div className="activity-months tnum" aria-hidden="true">
          {months.map(({ index, date }) => (
            <span key={date} style={{ "--col": index + 1 } as CSSProperties} data-old={index < firstMobileWeek || undefined}>
              <L en={formatDate(date, "en", { month: "short" })} tr={formatDate(date, "tr", { month: "short" })} />
            </span>
          ))}
        </div>
        <div className="activity-graph" role="img" aria-label={`${total} contributions`}>
          {weeks.map((week, index) => (
            <div key={index} className="activity-week" data-old={index < firstMobileWeek || undefined}>
              {week.map((day, dayIndex) => (
                <i key={day?.date ?? `pad-${dayIndex}`} data-level={day ? day.level : undefined} title={day ? `${day.date}: ${day.count}` : undefined} />
              ))}
            </div>
          ))}
        </div>
        <div className="activity-foot">
          <L
            className="tnum"
            en={copy.en.contributions.replace("{count}", total.toLocaleString("en-US"))}
            tr={copy.tr.contributions.replace("{count}", total.toLocaleString("tr-TR"))}
          />
          <span className="activity-legend" aria-hidden="true">
            <L en={copy.en.less} tr={copy.tr.less} />
            {[0, 1, 2, 3, 4].map((level) => <i key={level} data-level={level} />)}
            <L en={copy.en.more} tr={copy.tr.more} />
          </span>
        </div>
      </div>
    </section>
  );
}
