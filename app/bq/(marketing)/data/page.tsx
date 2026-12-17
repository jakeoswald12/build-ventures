import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getExplorerData } from "@/bq/lib/queries/entrepreneurs";
import { StatCard } from "@/bq/components/entrepreneurs/StatCard";
import { ArchetypeGrid } from "@/bq/components/entrepreneurs/ArchetypeGrid";
import { ExplorerScatterPlots } from "./ExplorerScatterPlots";
import { CorpusCommunicationRadar } from "./CorpusCommunicationRadar";
import TraitScatterChart from "./TraitScatterChart";
import BeeSwarmChart from "./BeeSwarmChart";
import Link from "next/link";
import { PageHeader, Section, EndCta } from "@/bq/components/swiss/Swiss";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "BQ Data",
  description:
    "Explore founder interviews grouped by problem-solving and creative approaches in Builder's Quotient.",
};

export default async function EntrepreneurExplorerPage() {
  const data = await getExplorerData();
  if (!data) notFound();

  const {
    gridCells,
    stats,
    entrepreneurs,
    corpusAvgPersonalityVector,
    personalityTraitStats,
    personalityVectors,
  } = data;
  const maxCount = Math.max(...gridCells.map((c) => c.count));

  const scatterDots = entrepreneurs.map((e) => ({
    id: e.id,
    name: e.name,
    piD1: e.pi_d1_score,
    piD2: e.pi_d2_score,
    ciD1: e.ci_d1_score,
    ciD2: e.ci_d2_score,
    archetypeKey: e.archetype_key,
  }));

  const traitStatsByKey = new Map(
    (personalityTraitStats ?? []).map((trait) => [trait.key, trait]),
  );

  const composureTrait = traitStatsByKey.get("pv_06");
  const formalityTrait = traitStatsByKey.get("pv_17");

  const communicationHighlights = [
    {
      eyebrow: "Average rating",
      value: composureTrait ? `${Math.round(composureTrait.mean * 100)}%` : "\u2014",
      traitName: "Composure Under Pressure",
      detail: "Mean composure rating across the interview profiles.",
    },
    {
      eyebrow: "Range of ratings",
      value: formalityTrait
        ? `${Math.round(formalityTrait.min * 100)}\u2013${Math.round(formalityTrait.max * 100)}%`
        : "\u2014",
      traitName: "Formality",
      detail: "Lowest and highest formality ratings in these interviews.",
    },
  ];

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Builder’s Quotient Research"
        title={<>How founders make decisions</>}
        lede={
          <>
            Explore {stats.totalEntrepreneurs} founders across{" "}
            {stats.totalIndustries} industries. These profiles describe the people
            in this collection. They don&rsquo;t tell us which approach leads to success.
          </>
        }
      >
        <div className="mt-[clamp(28px,3.5vw,44px)]">
          <Link
            href="/bq/assess/overview"
            className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap border border-ink px-[22px] text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Discover your archetype <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </PageHeader>

      <Section n="01" label="Findings">
        <div className="border-t border-ink">
          <StatCard
            value={`${stats.pctInsightDriven}%`}
            label="classified as insight-driven"
            sublabel="On the creative reasoning map"
          />
          <StatCard
            value={`${stats.pctExploratory}%`}
            label="classified as exploratory"
            sublabel="On the practical reasoning map"
          />
          <StatCard
            value={`${stats.dominantArchetype.pct}%`}
            label={stats.dominantArchetype.name}
            sublabel="Most common archetype in this collection"
          />
          <StatCard
            value={`${stats.emptyArchetypeCount} archetypes`}
            label="with no founders here"
            sublabel="Other groups may look different"
          />
        </div>
      </Section>

      <Section
        n="02"
        label="Archetypes"
        title="16 Archetypes"
        lede="Four approaches to solving problems crossed with four approaches to spotting opportunities give us 16 possible combinations."
      >
        <ArchetypeGrid cells={gridCells} maxCount={maxCount} />

        <div className="mt-8">
          <Link
            href="/bq/data/directory"
            className="inline-flex items-center gap-2 border-b border-ink py-1 text-[15px] font-semibold transition-colors hover:border-vermilion hover:text-vermilion"
          >
            Browse all {stats.totalEntrepreneurs} entrepreneurs
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </Section>

      <Section
        n="03"
        label="The data"
        title="The Data Behind the Archetypes"
        lede={
          <>
            <span className="hidden md:inline">
              Each dot represents a founder. Hover for a name or click to read
              how that founder approached decisions.
            </span>
            <span className="md:hidden">
              Each dot represents a founder. Tap for a name, then tap the arrow
              to open the profile.
            </span>
          </>
        }
      >
        <ExplorerScatterPlots dots={scatterDots} />
      </Section>

      {corpusAvgPersonalityVector && personalityTraitStats && (
        <Section
          n="04"
          label="Communication"
          title="How Entrepreneurs Communicate"
          lede={
            <>
              These ratings describe how founders came across in recorded
              interviews. A different audience or setting could change them.
            </>
          }
        >
          {/* Stat highlights: big numerals on ink rules */}
          <div className="grid grid-cols-1 border-t border-ink md:grid-cols-2 md:gap-x-6">
            {communicationHighlights.map((highlight) => (
              <div key={highlight.traitName} className="border-b border-ink pt-4 pb-5">
                <p className="text-sm text-faint">{highlight.eyebrow}</p>
                <p className="mt-4 bq-big text-[clamp(60px,8vw,104px)] tabular-nums">
                  {highlight.value}
                </p>
                <p className="mt-4 text-[17px] font-semibold">{highlight.traitName}</p>
                <p className="mt-1 max-w-[40ch] text-sm leading-5 text-text-secondary">
                  {highlight.detail}
                </p>
              </div>
            ))}
          </div>

          <ChartBlock
            title="Entrepreneurial Average — Communication Profile"
            description="Average ratings for 20 communication features in the available interview profiles."
          >
            <CorpusCommunicationRadar
              corpusAvgPersonalityVector={corpusAvgPersonalityVector}
            />
          </ChartBlock>

          <ChartBlock
            title="Where Founders Agree & Diverge"
            description="Each dot is one trait. High on the chart means founders vary widely; far right means the group scores high on average."
          >
            <TraitScatterChart traitStats={personalityTraitStats} />
          </ChartBlock>

          {personalityVectors && (
            <ChartBlock
              title={<>Five Traits, {personalityVectors.length}&nbsp;Profiles</>}
              description="Each dot is one profile. Compare the spread of ratings for each trait."
            >
              <BeeSwarmChart
                personalityVectors={personalityVectors}
                traitStats={personalityTraitStats}
              />
            </ChartBlock>
          )}
        </Section>
      )}

      <EndCta
        title="Which archetype are you?"
        body="Take the Builder’s Quotient assessment and find out."
        cta="Begin Assessment"
        href="/bq/assess/overview"
      />
    </main>
  );
}

function ChartBlock({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-[clamp(56px,7vw,88px)] border-t border-ink pt-5">
      <h3 className="text-[clamp(20px,2vw,24px)] font-semibold leading-tight tracking-[-0.025em]">
        {title}
      </h3>
      <p className="mt-2 mb-8 max-w-[56ch] text-[15px] leading-[1.5] text-text-secondary">
        {description}
      </p>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
