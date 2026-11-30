"use client";

import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shanmukha-anirudh-a15674193/", icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/Parker023", icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/anirudhshanmukha/", icon: FaInstagram },
  { label: "X", href: "https://x.com/Anirudh153421", icon: FaXTwitter },
];

export default function Navbar() {
  return (
    <header className="topbar content-width">
      <a className="wordmark" href="#home" aria-label="Shanmukha Anirudh home">
        <span className="mark">A<span>.</span></span>
        <span>ANIRUDH<span className="wordmark-sub"> / SOFTWARE ENGINEER</span></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="social-icons" aria-label="Social profiles">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        ))}
      </div>
    </header>
  );
}
