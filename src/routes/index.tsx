import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import {
  EducationSection,
  ProjectsSection,
  SkillsSection,
  LanguagesSection,
  WorkExperienceSection,
} from "@/components/portfolio/Sections";
import { PortfolioAssistant } from "@/components/portfolio/PortfolioAssistant";
import { Footer } from "@/components/portfolio/Footer";
import {
  fetchAcademics,
  fetchProfile,
  fetchProjects,
  fetchSkills,
  fetchWorkExperience,
} from "@/lib/portfolio";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Salman | Portfolio" },
      {
        name: "description",
        content: "Personal portfolio: selected projects, skills, and how to get in touch.",
      },
      { property: "og:title", content: "Muhammad Salman | Portfolio" },
      {
        property: "og:description",
        content: "Selected projects, skills, and ways to collaborate.",
      },
    ],
  }),
  loader: async ({ context: { queryClient } }) => {
    await Promise.all([
      queryClient.ensureQueryData({ queryKey: ["profile"], queryFn: fetchProfile }),
      queryClient.ensureQueryData({ queryKey: ["academics"], queryFn: fetchAcademics }),
      queryClient.ensureQueryData({ queryKey: ["work"], queryFn: fetchWorkExperience }),
      queryClient.ensureQueryData({ queryKey: ["skills"], queryFn: fetchSkills }),
      queryClient.ensureQueryData({ queryKey: ["projects"], queryFn: fetchProjects }),
    ]);
  },
  component: Index,
});

function Index() {
  const { data: profile } = useSuspenseQuery({ queryKey: ["profile"], queryFn: fetchProfile });
  const { data: academics } = useSuspenseQuery({
    queryKey: ["academics"],
    queryFn: fetchAcademics,
  });
  const { data: work } = useSuspenseQuery({ queryKey: ["work"], queryFn: fetchWorkExperience });
  const { data: skills } = useSuspenseQuery({ queryKey: ["skills"], queryFn: fetchSkills });
  const { data: projects } = useSuspenseQuery({ queryKey: ["projects"], queryFn: fetchProjects });

  return (
    <div className="portfolio-page min-h-screen">
      <Header copy={profile.homepage_labels} />
      <main>
        <Hero profile={profile} />
        <EducationSection items={academics} />
        <SkillsSection skills={skills} />
        <WorkExperienceSection items={work} />
        <ProjectsSection projects={projects} />
        <LanguagesSection languages={profile.languages ?? []} />
      </main>
      <Footer profile={profile} />
      <PortfolioAssistant copy={profile.homepage_labels} />
    </div>
  );
}
