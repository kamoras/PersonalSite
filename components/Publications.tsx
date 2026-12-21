import SectionHead from "./SectionHead";

const articles = [
  {
    title: "Reducing Toil: Concrete Strategies for Sustainable Velocity",
    href: "https://medium.com/thousandeyes-engineering/reducing-toil-concrete-strategies-for-sustainable-velocity-a45e43d9e385",
    description:
      "How consolidating fragmented C++ release pipelines and automating cross-platform agent performance validation reclaimed engineering time, and why toil reduction belongs in the roadmap rather than the margins.",
  },
  {
    title: "Enhancing Support for Multiple Platforms: A Comprehensive Analysis",
    href: "https://medium.com/thousandeyes-engineering/enhancing-support-for-multiple-platforms-a-comprehensive-analysis-9deea3e233a2",
    description:
      "An in-depth analysis of the engineering challenges and architectural strategies behind expanding Enterprise Agent platform support across operating systems at fleet scale.",
  },
];

const pdf = (number: string) =>
  `https://ppubs.uspto.gov/api/pdf/downloadPdf/${number}?source=USPAT&requestToken=eyJzdWIiOiJhYzhiOTQ5Zi1mZGJiLTQ4MjYtOTRhYi03OTQwYWIyNDMyYjEiLCJ2ZXIiOiI1YjBiYzhkNC00ODg0LTQyOTUtODAxYi1lZDBjYjI5YWM3YWYiLCJleHAiOjB9`;

const patents = [
  {
    number: "US 12,826,530 B2",
    granted: "Dec 8, 2026",
    title: "Network Performance Monitoring with Access Link Information",
    href: pdf("US-12826530-B2"),
    abstract:
      "A technique that lets an endpoint agent on a wireless device ask for a dedicated port to be configured on its access point, probe the network path through that port, and have the configuration removed once probing is done, so path measurements include the access link.",
  },
  {
    number: "US 12,562,955 B1",
    granted: "Feb 24, 2026",
    title: "Integrated Active Network Performance Monitoring Across Vantage Points",
    href: pdf("US-12562955-B1"),
    abstract:
      "A technique for identifying nodes lacking monitoring agents across distributed networks and combining data from multiple collection strategies to diagnose the root causes of network performance degradation.",
  },
];

const newTab = <span className="sr-only"> (opens in new tab)</span>;

export default function Publications() {
  return (
    <section className="wrap sec" id="publications" data-track aria-labelledby="publications-heading">
      <SectionHead id="publications" title="Publications" />
      <div className="pubs">
        <div className="patents">
          {patents.map(({ number, granted, title, href, abstract }, i) => (
            <article key={number} className="patent reveal" aria-labelledby={`patent-${i}-title`}>
              <p className="label">Patent · Granted {granted}</p>
              <p className="patent-no">
                <span className="sr-only">US patent </span>
                {number}
              </p>
              <h3 id={`patent-${i}-title`}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {title}
                  {newTab}
                </a>
                <span className="ext" aria-hidden="true" />
              </h3>
              <p className="abs">{abstract}</p>
              <p className="pm meta">
                <span>Cisco Technology, Inc.</span>
                <span>Full text (PDF), USPTO</span>
              </p>
            </article>
          ))}
        </div>
        <div className="articles">
          {articles.map(({ title, href, description }) => (
            <article key={href} className="reveal">
              <p className="meta">ThousandEyes Engineering, on Medium</p>
              <h3>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {title}
                  {newTab}
                </a>
                <span className="ext" aria-hidden="true" />
              </h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
