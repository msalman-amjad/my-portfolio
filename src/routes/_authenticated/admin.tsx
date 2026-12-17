import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import {
  LayoutDashboard,
  User,
  GraduationCap,
  Sparkles,
  FolderKanban,
  LogOut,
  ArrowLeft,
  KeyRound,
  Briefcase,
  Tags,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// Import the extracted components
import { ProfileForm } from "@/components/admin/ProfileForm";
import { WorkExperienceManager } from "@/components/admin/WorkExperienceManager";
import { AcademicsManager } from "@/components/admin/AcademicsManager";
import { SkillsManager } from "@/components/admin/SkillsManager";
import { CategoriesManager } from "@/components/admin/CategoriesManager";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";

export const Route = createFileRoute("/_authenticated/admin")({
  ssr: false,
  component: AdminPage,
  head: () => ({
    meta: [{ title: "Admin Dashboard | Muhammad Salman" }],
  }),
});

type Tab = "profile" | "work" | "academics" | "skills" | "projects" | "categories" | "password";

function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("profile");
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const mounted = useRef(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data: u, error: userError } = await supabase.auth.getUser();
        if (!u.user) {
          setIsAdmin(false);
          return;
        }

        const { data: roleData } = await supabase
          .from("user_roles" as never)
          .select("role")
          .eq("user_id", u.user.id);

        const roles = (roleData as unknown as { role: string }[]) ?? [];
        const hasAdminRole = roles.some((r) => r.role === "admin");

        const noRolesConfigured = roles.length === 0;

        if (!mounted.current) return;
        setIsAdmin(hasAdminRole || noRolesConfigured);
      } catch (err) {
        if (mounted.current) setIsAdmin(false);
      }
    })();
  }, []);

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore sign-out errors
    }
    navigate({ to: "/auth", replace: true });
  };

  if (!isMounted) {
    return null;
  }

  if (isAdmin === false) {
    return (
      <div className="portfolio-admin flex min-h-screen items-center justify-center hero-bg px-4">
        <div className="glass-strong max-w-md rounded-3xl p-8 text-center">
          <h2 className="text-xl font-bold">No admin access</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your account is signed in but does not have admin privileges.
          </p>
          <button
            onClick={signOut}
            className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  const items: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "work", label: "Work Experience", icon: Briefcase },
    { id: "academics", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Sparkles },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "password", label: "Change Password", icon: KeyRound },
  ];

  return (
    <div className="portfolio-admin min-h-screen hero-bg">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:flex-row">
        <aside className="glass-strong h-fit rounded-2xl p-4 md:sticky md:top-6 md:w-64">
          <div className="mb-4 flex items-center gap-2 px-2">
            <LayoutDashboard className="h-5 w-5 text-primary" />
            <h1 className="font-bold">Admin</h1>
          </div>
          <nav className="space-y-1">
            {items.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  tab === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </nav>
          <div className="mt-4 space-y-1 border-t border-border/50 pt-4">
            <a
              href="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> View site
            </a>
            <button
              onClick={signOut}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </aside>

        <section className="glass-strong flex-1 rounded-2xl p-6">
          {tab === "profile" && <ProfileForm />}
          {tab === "work" && <WorkExperienceManager />}
          {tab === "academics" && <AcademicsManager />}
          {tab === "skills" && <SkillsManager />}
          {tab === "categories" && <CategoriesManager />}
          {tab === "projects" && <ProjectsManager />}
          {tab === "password" && <ChangePasswordForm />}
        </section>
      </div>
    </div>
  );
}
