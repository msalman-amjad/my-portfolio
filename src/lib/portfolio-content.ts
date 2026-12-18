import type { Project } from "@/lib/portfolio";

export const technicalSkills = [
  ["Programming Languages", "C++, Python, JavaScript, SQL"],
  ["Web Development", "React, Next.js, MERN Stack, Tailwind CSS, FastAPI, Payload CMS"],
  ["Machine Learning Libraries", "NumPy, pandas, scikit-learn, Matplotlib"],
  ["Databases and Deployment", "PostgreSQL, SQL Server, Supabase, Vercel, Render"],
  ["Core Skills", "Data Structures and Algorithms, Object-Oriented Programming (OOP), Software Architecture, Requirements Engineering"],
];

const projectSummaries = [
  ["retail lens", "Retail Lens helps retailers", "Retailers often have plenty of purchase data and little guidance on whom to contact next. Retail Lens groups customers by how recently and frequently they buy and how much they spend, then suggests a follow-up for each group."],
  ["the freelance gig forecaster", "An AI-powered forecasting tool", "Freelancers can struggle to judge which gigs are worth pursuing. This prototype estimates how factors such as rate, turnaround time, and portfolio size affect the chance of winning a gig, using simulated proposal data."],
  ["e-commerce churn predictor", "A full-stack machine learning application", "Online stores can miss early signs that a customer is about to leave. The dashboard flags accounts with higher churn risk so retention teams can prioritize outreach."],
  ["dynamic developer portfolio & headless cms", "A high-performance, data-driven portfolio", "Updating a portfolio and CV separately makes it easy for them to fall out of sync. This site lets the owner manage content in one place and reuse it across the portfolio and CV."],
  ["professional b2b supplier website", "Designed and developed a modern", "An industrial supplier’s outdated website made its products difficult to browse. The redesigned site makes product categories easier to find and browse on phones and desktops."],
  ["hostel management system", "I built a full-fledged Hostel", "Hostel staff need to track room availability, bookings, approvals, and payments together. The app gives staff a shared view of occupancy and lets students follow their booking requests."],
] as const;

export function projectProblemDescription(project: Project) {
  const title = project.title.trim().toLowerCase();
  // Use the revised copy for legacy descriptions and respect later admin edits.
  const revised = projectSummaries.find(([name, legacy]) => name === title && project.description?.trim().startsWith(legacy));
  return revised?.[2] ?? project.description;
}
