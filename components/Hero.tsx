import Image from "next/image";
import CountUp from "./CountUp";
import PrideFlag from "./PrideFlag";
import { siteConfig } from "@/lib/site";

const stats = [
  { value: 9, suffix: "+", label: "Years in industry" },
  { value: 5, suffix: "", label: "Companies" },
  { value: 7, suffix: "", label: "Engineering roles" },
];

// Server-rendered and unanimated (apart from the surname's CSS shimmer), so
// the heading paints with the first frame.
export default function Hero() {
  const [firstName, ...rest] = siteConfig.name.split(" ");

  return (
    <section className="wrap hero" aria-labelledby="name">
      <div className="hero-top">
        <PrideFlag title="Progress Pride flag, in support of LGBTQ+ Pride" className="pride-flag" />
      </div>

      <h1 className="name" id="name">
        {firstName} <em>{rest.join(" ")}</em>
      </h1>

      <div className="grid-margin hero-grid">
        <div>
          <p className="lede">
            I&rsquo;m a senior software engineer at <b>Cisco ThousandEyes</b>, building the software enterprises use to
            see their networks. I also write about AI and open source.
          </p>
          <div className="actions">
            <a className="btn solid" href="#writing">
              Read the essays
            </a>
            <a className="textlink" href={siteConfig.resumeDocumentPath} target="_blank" rel="noopener noreferrer">
              Résumé (PDF)<span className="sr-only"> (opens in new tab)</span>
            </a>
            <a className="textlink" href="#community">Free mentorship</a>
          </div>
          <dl className="hero-stats">
            {stats.map(({ value, suffix, label }) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd>
                  <CountUp value={value} suffix={suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="hero-margin" aria-label="Highlights">
          <Image className="portrait" src="/images/ryan.jpg" alt="Ryan Mack" width={240} height={240} priority />
          <div>
            <p className="mnote">
              <b>Second patent granted</b>, Dec 8, 2026. US 12,826,530 B2, on network monitoring with access link information.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
