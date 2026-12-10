import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { L } from "@/components/custom/localized";
import { PostTitleTransition } from "@/components/custom/page-transition";
import { ProjectIcon } from "@/components/custom/project-icon";
import { formatDate, locales, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import settings from "@/lib/settings";
import type { Experience, Project } from "@/types/settings";
import { GitHubActivity } from "./github-activity";
import { PhotoGallery } from "./photo-gallery";

function ProjectChip({ project }: { project: Project }) {
  return (
    <a className="chip" href={project.live || project.repo} target="_blank" rel="noreferrer">
      <ProjectIcon name={project.icon} logo={project.logo} size={16} />
      {project.name}
    </a>
  );
}

function CompanyChip({ job }: { job: Experience }) {
  return (
    <Link className="chip" href={job.path}>
      {job.logo ? (
        <span className="brand-tile chip-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG */}
          <img src={job.logo} alt="" width={16} height={16} />
        </span>
      ) : null}
      {job.name}
    </Link>
  );
}

function JobMark({ job }: { job: Experience }) {
  if (job.logo) {
    return (
      <span className="job-mark brand-tile">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG */}
        <img src={job.logo} alt="" width={30} height={30} />
      </span>
    );
  }
  return <span className="job-mark">{job.icon === "braces-line" ? "{ }" : job.name.charAt(0)}</span>;
}

export default async function HomepageView() {
  const { home, projects, experience, social, resume, categories, routes } = settings;
  const { copy } = home;
  const posts = (await getPosts()).slice(0, home.postLimit);
  const github = social.find((link) => link.name === "github")!;
  const company = experience.find((job) => job.id === home.companyId)!;
  const introProjects = home.introProjectIds.map((id) => projects[id]);

  const intro = (locale: Locale) => {
    const text = copy[locale];
    return (
      <>
        {text.greeting} <CompanyChip job={company} />
        {text.afterCompany} {text.projectsIntroduction}{" "}
        {introProjects.map((project, index) => (
          <Fragment key={project.id}>
            {index > 0 ? (index === introProjects.length - 1 ? ` ${text.and} ` : ", ") : null}
            <ProjectChip project={project} />
          </Fragment>
        ))}
        {text.afterProjects}
      </>
    );
  };

  return (
    <div className="home">
      <section className="home-intro" aria-label="About">
        <L as="p" className="home-lead" en={intro("en")} tr={intro("tr")} />
        <L as="p" className="home-lead home-lead-soft" en={copy.en.closing} tr={copy.tr.closing} />
        <PhotoGallery photos={settings.gallery} />
        <L as="p" className="home-personal" en={copy.en.personal} tr={copy.tr.personal} />

        {settings.hiring ? (
          <p className="home-status">
            <span className="home-status-dot" aria-hidden="true" />
            <L en={copy.en.status} tr={copy.tr.status} />
          </p>
        ) : null}

        <nav className="home-links" aria-label="Links">
          {social.map((link) => (
            <Fragment key={link.id}>
              <a href={link.path} target={link.name === "mail" ? undefined : "_blank"} rel="noreferrer">
                {link.name === "mail" ? <L en={copy.en.email} tr={copy.tr.email} /> : link.name === "x" ? "X" : link.label}
              </a>
              <span className="home-links-sep" aria-hidden="true">·</span>
            </Fragment>
          ))}
          <a href={resume} target="_blank" rel="noopener noreferrer">
            <L en={copy.en.resume} tr={copy.tr.resume} />
          </a>
        </nav>
      </section>

      <GitHubActivity username={settings.github!} profileUrl={github.path} copy={copy} />

      <section className="home-section" aria-labelledby="home-experience">
        <div className="section-head">
          <h2 id="home-experience" className="section-label">
            <L en={copy.en.experience} tr={copy.tr.experience} />
          </h2>
          <Link className="section-more" href={routes.works}>
            <L en={copy.en.allExperience} tr={copy.tr.allExperience} />
          </Link>
        </div>
        <div className="job-list">
          {experience.map((job) => {
            const [from, to] = job.period.split(" — ");
            return (
              <Link className="job" href={job.path} key={job.id}>
                <JobMark job={job} />
                <span className="job-text">
                  <span className="job-name">{job.name}</span>
                  <L className="job-title" en={job.title} tr={job.tr?.title} />
                </span>
                <span className="job-period tnum">
                  {from} — {to === "Present" ? <L en={copy.en.now} tr={copy.tr.now} /> : to}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-projects">
        <div className="section-head">
          <h2 id="home-projects" className="section-label">
            <L en={copy.en.projects} tr={copy.tr.projects} />
          </h2>
          <a className="section-more" href={github.path} target="_blank" rel="noreferrer">
            <L en={copy.en.moreProjects} tr={copy.tr.moreProjects} />
          </a>
        </div>
        <div className="project-grid">
          {home.projectIds.map((id) => {
            const project = projects[id];
            return (
              <a className="project-card" href={project.live || project.repo} key={id} target="_blank" rel="noreferrer">
                <span className="project-card-top">
                  <span className="project-card-icon">
                    <ProjectIcon name={project.icon} logo={project.logo} size={24} />
                  </span>
                  <span className="project-card-name">{project.name}</span>
                  <ArrowUpRight size={14} className="project-card-arrow" aria-hidden="true" />
                </span>
                <L as="span" className="project-card-text" en={project.explain} tr={project.tr?.explain} />
                <span className="project-card-tech">{project.tech.replaceAll(", ", " · ")}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-writing">
        <div className="section-head">
          <h2 id="home-writing" className="section-label">
            <L en={copy.en.writing} tr={copy.tr.writing} />
          </h2>
          <Link className="section-more" href={routes.write}>
            <L en={copy.en.allPosts} tr={copy.tr.allPosts} />
          </Link>
        </div>
        <table className="post-table">
          <thead>
            <tr>
              <th scope="col"><L en={copy.en.year} tr={copy.tr.year} /></th>
              <th scope="col"><L en={copy.en.date} tr={copy.tr.date} /></th>
              <th scope="col"><L en={copy.en.title} tr={copy.tr.title} /></th>
              <th scope="col" className="post-table-cat"><span className="sr-only">Category</span></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => {
              const year = post.publishDate.slice(0, 4);
              const previousYear = posts[index - 1]?.publishDate.slice(0, 4);
              const firstOfYear = year !== previousYear;
              const newYear = firstOfYear && index > 0;
              const category = categories[post.category];
              const [en, tr] = locales.map((locale) =>
                formatDate(post.publishDate, locale, locale === "tr" ? { day: "2-digit", month: "2-digit" } : { day: "2-digit", month: "short" }).replace(".", "/"),
              );
              return (
                <tr key={post.slug} data-new-year={newYear || undefined}>
                  <td className="post-table-year tnum">{firstOfYear ? year : null}</td>
                  <td className="post-table-date tnum">
                    <time dateTime={post.publishDate}><L en={en} tr={tr} /></time>
                  </td>
                  <td className="post-table-title">
                    <PostTitleTransition slug={post.slug}>
                      <Link href={post.path}>{post.title}</Link>
                    </PostTitleTransition>
                    <span className="post-lang-tag" data-locale="en" title="Written in Turkish">TR</span>
                  </td>
                  <td className="post-table-cat">
                    {category ? <L en={category.en} tr={category.tr} /> : post.category}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
