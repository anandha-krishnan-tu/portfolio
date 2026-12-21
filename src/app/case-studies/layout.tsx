import Link from "next/link";
import { CustomCursor } from "@/components/CustomCursor";
import { Navigation } from "@/components/Navigation";
import "./case-studies.css";

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main id="main">{children}</main>
      <footer className="cs-footer shell">
        <span>© {new Date().getFullYear()} Anandhakrishnan T U</span>
        <Link href="/#contact">Contact</Link>
      </footer>
      <CustomCursor />
    </>
  );
}
