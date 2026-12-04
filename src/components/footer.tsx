import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { MaskTitle } from "@/components/motion-ui";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top"><span className="eyebrow">BEFORE THE FIRST DRAWING</span><span className="footer-cross" aria-hidden="true">+</span></div>
        <div className="footer-invite"><MaskTitle>Every landmark began as<br /><em>a conversation.</em></MaskTitle><Link href="/contact" className="footer-cta" aria-label="Let's talk — contact JD CORP"><ArrowUpRight size={42} strokeWidth={1} /><span>LET&apos;S TALK</span></Link></div>
        <div className="footer-grid">
          <div><Link href="/" className="footer-logo" aria-label="JD CORP home"><img src="/images/logo.png" alt="JD CORP" className="footer-logo-img" /></Link><p>Business beyond boundaries.<br />Seven businesses, one group.</p></div>
          <div><span className="footer-label">DISCOVER</span><Link href="/about">About</Link><Link href="/businesses">Businesses</Link><Link href="/services">How we engage</Link><Link href="/projects">Projects</Link></div>
          <div><span className="footer-label">EXPLORE</span><Link href="/sustainability">Responsibility</Link><Link href="/insights">Journal</Link><Link href="/careers">Careers</Link><Link href="/contact">Contact</Link></div>
          <div><span className="footer-label">CONNECT</span><p>A plot, a project or a partnership?<br />Tell us about it.</p><Link href="/contact" className="footer-contact-link">Get in touch <ArrowUpRight size={15} /></Link>{site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}{site.social.map((item) => <a href={item.href} key={item.href} rel="noopener noreferrer" target="_blank">{item.label}</a>)}</div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} JD CORP. All rights reserved.</span><span>SECTOR PHOTOGRAPHY IS ILLUSTRATIVE</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </div>
    </footer>
  );
}
