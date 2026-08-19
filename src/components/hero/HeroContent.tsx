import { ArrowDownRight, MapPin } from "lucide-react";
import type { Profile } from "@/src/data/profile";

interface HeroContentProps {
  readonly profile: Profile;
  readonly isActivated: boolean;
}

export function HeroContent({ profile, isActivated }: HeroContentProps) {
  return (
    <div className="hero-copy" id="hero-summary">
      <div className="hero-copy-label">
        <MapPin size={14} strokeWidth={2} aria-hidden="true" />
        {profile.location}
      </div>

      <h1 className={`hero-title hero-title-reveal ${isActivated ? "is-visible" : ""}`}>
        <span>{profile.name}</span>
        <span className="hero-title-accent">Business + Technology + Analytics</span>
      </h1>

      <div className={`hero-reveal ${isActivated ? "is-visible" : ""}`}>
        <p className="hero-role">{profile.identity}</p>
        <p className="hero-description">{profile.shortIntroduction}</p>
        <a className="hero-cta" href="#hero-summary">
          <span>Explore my profile</span>
          <ArrowDownRight size={18} strokeWidth={2.2} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
