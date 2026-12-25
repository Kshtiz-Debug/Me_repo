import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {profile.name} <span className="text-accent">·</span> Made with
        intention.
      </span>
      <span>{profile.location}</span>
    </footer>
  );
}
