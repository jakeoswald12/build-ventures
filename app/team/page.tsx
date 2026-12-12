import type { Metadata } from 'next'
import { ADVISORS, ADVISOR_PHOTOS_V2, BOARD, STUDIO_TEAM } from '@/lib/data/build'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { People } from '@/components/bv/Blocks'
import styles from '@/components/bv/bv.module.css'

/**
 * Team: as full-screen panels, with
 * every headshot in colour, seven to a row, and the restyled advisor photos.
 */
export const metadata: Metadata = {
  title: 'Team',
  description: 'The team behind Build Ventures: the studio team, the board, Student Fellows and volunteer project advisors.',
}

export default function TeamPage() {
  return (
    <Page>
      <PageHero
        title={<>Meet the <em>Team</em></>}
        lede="Some of the best founders, operators and investors in the country, missionally aligned and working alongside the students we serve."
      />

      <Section
        id="team"
        n="01"
        label="Studio team"
        tone="ink"
        title={<>The <em>studio team.</em></>}
        lede="The full-time team that runs the studio day to day: building companies, leading project teams and opening doors for our students."
      >
        <div className={`${styles.peopleColor} ${styles.peopleSeven}`}>
          <People people={STUDIO_TEAM} photos={ADVISOR_PHOTOS_V2} />
        </div>
      </Section>

      <Section
        id="board"
        n="02"
        label="Board"
        title={<>Guided by<br /><em>{BOARD.length} strategic experts.</em></>}
        lede="An advisory board of founders, executives and investors who shape our strategy, hold us accountable and put their networks to work for our students."
      >
        <div className={`${styles.peopleColor} ${styles.peopleSeven}`}>
          <People people={BOARD} photos={ADVISOR_PHOTOS_V2} />
        </div>
      </Section>

      <Section
        id="fellows"
        n="03"
        label="Student Fellows"
        tone="paper"
        title={<>Graduate <em>Builder Fellows.</em></>}
        lede="Builder Scholars who have graduated and been selected to launch and scale companies full time at Build Ventures. Our first cohort of Fellows will be selected in spring 2027."
      >
        {/* The current Fellows (FELLOWS in lib/data/build.ts) are set aside for now;
            seven open seats stand in until the spring 2027 class is selected. */}
        <div className={`${styles.peopleSeven} ${styles.fellowsFit}`}>
          <ul className={styles.people}>
            {Array.from({ length: 7 }, (_, i) => (
              <li key={i} data-reveal style={{ '--d': i % 5 } as React.CSSProperties}>
                <span className={styles.faceWrap}>
                  <span className={`${styles.face} ${styles.faceTbd}`} aria-hidden="true">
                    <em>?</em>
                  </span>
                </span>
                <b>TBD</b>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="advisors"
        n="04"
        label="Project advisors"
        title={<>An army of <em>mentors.</em></>}
        lede="Each team is coached week to week by a professionally excellent, mission-aligned project advisor."
      >
        <div className={`${styles.peopleColor} ${styles.peopleSeven}`}>
          <People people={ADVISORS} photos={ADVISOR_PHOTOS_V2} />
        </div>
      </Section>

      {/* Firm advisors (FIRM_ADVISORS in lib/data/build.ts) are hidden for now. */}
    </Page>
  )
}
