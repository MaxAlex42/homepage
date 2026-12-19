export interface ChangelogEntry {
  version: string;
  title: string;
  description: string;
  date: string;
}

export const changelog: ChangelogEntry[] = [
  {
  version: "0.0.9",
    title: "Add custom favicon",
    description: "Added a custom, self-pixeled favicon",
    date: "2026-12-19"
  },
  {
    version: "0.0.8",
    title: "Update dependencies",
    description: "",
    date: "2026-12-19"
  },
  {
    version: "0.0.7",
    title: "Blog Series Support",
    description:
      "Added support for grouping blog posts into series using Markdown frontmatter, including series-aware post navigation, series indicators on blog cards, dynamic filtering by series, and combined series, tag and search filtering on the blog overview.",
    date: "2026-10-07",
  },
  {
    version: "0.0.6",
    title: "Quiz System",
    description:
      "Added a complete XML-powered quiz system with support for scored quizzes, multiple-choice questions, true-or-false questions, result-set quizzes, answer-based scoring, dynamic result evaluation, quiz filtering, progress tracking and retry functionality.",
    date: "2026-10-05",
  },
  {
    version: "0.0.5",
    title: "About Page",
    description:
      "Added a detailed About page with an expanded personal profile, professional focus, long-form CV structure, technology stack, experience, education, interests and supporting sidebar information.",
    date: "2026-10-04",
  },
  {
    version: "0.0.4",
    title: "Projects System",
    description:
      "Added a complete projects system with Markdown-based project entries, filtering by technology and status, project statistics, individual project detail pages, repository and website links, and featured projects on the homepage.",
    date: "2026-10-04",
  },
  {
    version: "0.0.3",
    title: "Blog system",
    description:
      "Added Markdown blog posts, filtering, article pages and RSS support.",
    date: "2026-10-04",
  },
  {
    version: "0.0.2",
    title: "Three-column homepage",
    description:
      "Added the new homepage layout with dedicated left, main, and right columns.",
    date: "2026-07-11",
  },
];
