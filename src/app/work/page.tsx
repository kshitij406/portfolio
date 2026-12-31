import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import WorkGrid from "@/components/WorkGrid";
import { pageMeta } from "@/lib/seo";
import { SMALLER } from "@/data/content";

export const metadata: Metadata = pageMeta({
  path: "/work",
  title: "Software projects and hackathon wins",
  description:
    "Fifteen projects by Kshitij Jha, a Computer Science student in the UK: hackathon winners for Mauritius, client websites, mobile apps, AI agents and Python tools.",
});

export default function Work() {
  return (
    <main className="page">
      <PageHead tag="Projects" tone="yellow" title={<>Fifteen projects, start to finish</>}>
        <p>Products, client sites and hackathon builds, 2025 to now. Each one opens into the story and, where there is one, a demo you can use.</p>
      </PageHead>

      <WorkGrid />

      <section className="smaller" aria-labelledby="smaller-h">
        <h2 id="smaller-h" className="display">Smaller things</h2>
        <ul>
          {SMALLER.map((s) => (
            <li key={s.name}>
              <a href={s.href} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                <span>{s.name}</span>
                <span>{s.what}</span>
                <span>{s.lang}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </main>
  );
}
