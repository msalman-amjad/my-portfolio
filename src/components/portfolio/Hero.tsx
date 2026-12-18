import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Github, GripHorizontal, Linkedin, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { defaultHeroIntro, defaultHomepageLabels, type Profile } from "@/lib/portfolio";

function Portrait({ profile }: { profile: Profile }) {
  const usesStudioPortrait = profile.avatar_url === "https://fpkwtudvgiwcojuykkmm.supabase.co/storage/v1/object/public/portfolio-media/clmx2z1vgdh.jpeg";
  const portraitUrl = usesStudioPortrait ? "/salman-studio-portrait.webp" : profile.avatar_url;
  const rig = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const drag = useRef({ id: -1, x: 0, moved: false });
  const angle = useRef(-6);
  const speed = useRef(0);

  useEffect(() => {
    const node = rig.current;
    if (!node) return;
    const portrait = node;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    function animate(now: number) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (drag.current.id === -1) {
        const rest = -5 + (reduced.matches ? 0 : Math.sin(now / 1550) * 1.6);
        speed.current += ((rest - angle.current) * 42 - 5 * speed.current) * dt;
        angle.current = reduced.matches ? rest : angle.current + speed.current * dt;
      }
      portrait.style.transform = "rotate(" + angle.current + "deg)";
      frame = requestAnimationFrame(animate);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(animate);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const roles = Array.isArray(profile.roles)
    ? profile.roles
    : (profile.roles || "").replace(/[\[\]"]/g, "").split(",");
  return (
    <div className="portrait-stage">
      <div className="orbital-art" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="badge-rig" ref={rig}>
        <div className="woven-strap" aria-hidden="true" />
        <button
          type="button"
          aria-label="Flip Salman's profile card"
          aria-pressed={flipped}
          className="identity-pass"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { id: event.pointerId, x: event.clientX, moved: false };
            speed.current = 0;
          }}
          onPointerMove={(event) => {
            if (drag.current.id !== event.pointerId) return;
            const dx = event.clientX - drag.current.x;
            if (!drag.current.moved && Math.abs(dx) < 4) return;
            drag.current.moved = true;
            angle.current = Math.max(-26, Math.min(26, angle.current - dx * 0.2));
            drag.current.x = event.clientX;
          }}
          onLostPointerCapture={() => { drag.current.id = -1; }}
          onClick={(event) => {
            if (event.detail === 0 || !drag.current.moved) setFlipped((value) => !value);
          }}
        >
          <span className="pass-inner">
            <span className="pass-side" aria-hidden={flipped}>
              <span className="pass-slot" />
              <span className="pass-photo">
                {portraitUrl ? <img src={portraitUrl} alt={profile.full_name} draggable={false} style={usesStudioPortrait ? { filter: "none" } : undefined} /> : (profile.homepage_labels?.brand || "MS")}
              </span>
              <span className="pass-caption">
                <span><strong>{profile.full_name}</strong><small>{profile.title}</small></span>
                <span className="barcode" aria-hidden="true" />
              </span>
            </span>
            <span className="pass-side pass-reverse" aria-hidden={!flipped}>
              <strong>{profile.full_name}</strong>
              {roles.filter(Boolean).slice(0, 5).map((role, i) => <span key={i}>{role.trim()}</span>)}
              <small>{profile.email}</small>
            </span>
          </span>
        </button>
      </div>
      <span className="drag-hint"><GripHorizontal size={16} /> {profile.homepage_labels?.portraitHint || defaultHomepageLabels.portraitHint}</span>
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const labels = { ...defaultHomepageLabels, ...profile.homepage_labels };
  const names = (profile.full_name || "Muhammad Salman").toLowerCase().trim().split(/\s+/);
  const last = names.pop();
  return (
    <section id="home" className="studio-hero">
      <div className="hero-wrap">
        <div className="hero-copy">
          <p className="hero-field">{labels.heroTagline}</p>
          <h1>{names.join(" ")} <em>{last}</em></h1>
          <p className="hero-intro">
            {profile.hero_intro || defaultHeroIntro}
          </p>
          <div className="hero-links">
            <a href="#projects">{labels.projectsButton} <ArrowDownRight size={19} /></a>
            <Link to="/cv">{labels.cvButton} <ArrowUpRight size={18} /></Link>
          </div>
          <div className="hero-social">
            {profile.github_url && <a href={profile.github_url} aria-label="GitHub"><Github size={20} /></a>}
            {profile.linkedin_url && <a href={profile.linkedin_url} aria-label="LinkedIn"><Linkedin size={20} /></a>}
            {profile.email && <a href={"mailto:" + profile.email} aria-label="Email"><Mail size={20} /></a>}
            {profile.bio && <details><summary>{labels.aboutButton}</summary><p>{profile.bio}</p></details>}
          </div>
        </div>
        <Portrait profile={profile} />
      </div>
    </section>
  );
}
