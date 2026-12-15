import type { Metadata } from 'next'
import { EssayShell, H2, P, Plate, Quote, Reading } from '@/components/thesis/Essay'
import { MODEL } from '@/lib/data/thesis'

/**
 * /thesis/the-inheritance — the essay behind the Philosophy section of
 * /thesis: what the West built, the evidence that it is in decline, and why
 * the studio's answer is to build. It ends by handing the reader to the next
 * section (Model) and its essay.
 */

const TITLE = 'The Inheritance'
const DESCRIPTION =
  'We think we’re spending the West’s Christian inheritance. Here’s what we intend to do about it with an hour of a founder’s time each week.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/thesis/the-inheritance' },
  openGraph: {
    url: '/thesis/the-inheritance',
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    images: ['/thesis/course-of-empire/3-consummation.jpg'],
  },
}

const IMG = '/thesis/course-of-empire/'

const READING = [
  { author: 'Tom Holland', work: 'Dominion: How the Christian Revolution Remade the World', year: '2019' },
  { author: 'Joseph Henrich', work: 'The WEIRDest People in the World', year: '2020' },
  { author: 'Sir John Glubb', work: 'The Fate of Empires and Search for Survival', year: '1976' },
  { author: 'Aleksandr Solzhenitsyn', work: 'A World Split Apart (Harvard address)', year: '1978' },
  { author: 'C. S. Lewis', work: 'The Abolition of Man', year: '1943' },
  { author: 'Dorothy L. Sayers', work: 'The Greatest Drama Ever Staged', year: '1938' },
  { author: 'John Winthrop', work: 'A Model of Christian Charity', year: '1630' },
  { author: 'David Hackett Fischer', work: 'Washington’s Crossing', year: '2004' },
  { author: 'Os Guinness', work: 'A Free People’s Suicide', year: '2012' },
  { author: 'George Berkeley', work: 'Verses on the Prospect of Planting Arts and Learning in America', year: '1752' },
]

const SOURCES = [
  { title: 'John Harvard’s gift and the library fire', href: 'https://askarc.hul.harvard.edu/faq/326814', site: 'Harvard University Archives' },
  { title: 'Tale of John Harvard’s surviving book', href: 'https://news.harvard.edu/gazette/story/2007/11/tale-of-john-harvards-surviving-book/', site: 'Harvard Gazette' },
  { title: 'A history of global living conditions', href: 'https://ourworldindata.org/a-history-of-global-living-conditions', site: 'Our World in Data' },
  { title: 'Declaration of Independence: A Transcription', href: 'https://www.archives.gov/founding-docs/declaration-transcript', site: 'National Archives' },
  { title: 'The meeting in Rochester, July 5, 1852', href: 'https://frederickdouglasspapersproject.com/s/digitaledition/item/16068', site: 'Frederick Douglass Papers Project' },
  { title: 'Frederick Douglass, What to the Slave Is the Fourth of July?', href: 'https://constitutioncenter.org/media/files/12.3_Primary_Source__Frederick_Douglass%2C_What_to_the_Slave_is_the_Fourth_of_July_%281852%29_.pdf', site: 'National Constitution Center' },
  { title: 'The Course of Empire series', href: 'https://explorethomascole.org/project/course-of-empire-series-page/', site: 'Thomas Cole National Historic Site' },
  { title: 'The Consummation of Empire', href: 'https://explorethomascole.org/project/the-consummation-of-empire/', site: 'Thomas Cole National Historic Site' },
  { title: 'Destruction', href: 'https://explorethomascole.org/project/destruction/', site: 'Thomas Cole National Historic Site' },
  { title: 'Desolation', href: 'https://explorethomascole.org/project/desolation/', site: 'Thomas Cole National Historic Site' },
  { title: 'Sir John Glubb, The Fate of Empires and Search for Survival', href: 'https://people.uncw.edu/kozloffm/glubb.pdf', site: 'UNC Wilmington' },
  { title: 'Births: Provisional Data for 2025', href: 'https://www.cdc.gov/nchs/data/vsrr/vsrr043.pdf', site: 'CDC' },
  { title: 'A record-high share of 40-year-olds in the U.S. have never been married', href: 'https://www.pewresearch.org/short-reads/2023/06/28/a-record-high-share-of-40-year-olds-in-the-us-have-never-been-married/', site: 'Pew Research Center' },
  { title: 'U.S. church membership falls below majority for first time', href: 'https://news.gallup.com/poll/341963/church-membership-falls-below-majority-first-time.aspx', site: 'Gallup' },
  { title: 'Public trust in government: 1958–2025', href: 'https://www.pewresearch.org/politics/2025/12/04/public-trust-in-government-1958-2025/', site: 'Pew Research Center' },
  { title: 'NAEP scores for the class of 2024 show major declines', href: 'https://www.chalkbeat.org/2025/09/09/naep-scores-12th-grade-math-reading-declines/', site: 'Chalkbeat' },
  { title: '2023 Youth Risk Behavior Survey results', href: 'https://www.cdc.gov/yrbs/results/2023-yrbs-results.html', site: 'CDC' },
  { title: 'What is the national debt costing us?', href: 'https://www.pgpf.org/article/what-is-the-national-debt-costing-us/', site: 'Peter G. Peterson Foundation' },
  { title: 'A World Split Apart', href: 'https://www.solzhenitsyncenter.org/a-world-split-apart', site: 'The Aleksandr Solzhenitsyn Center' },
  { title: 'A Model of Christian Charity', href: 'https://teachingamericanhistory.org/document/a-model-of-christian-charity-2/', site: 'Teaching American History' },
  { title: 'The Greatest Drama Ever Staged', href: 'https://www.plough.com/articles/the-greatest-drama-ever-staged', site: 'Plough' },
  { title: 'George Washington to Samuel Washington, 18 December 1776', href: 'https://founders.archives.gov/documents/Washington/03-07-02-0299', site: 'Founders Online' },
  { title: 'James Monroe', href: 'https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/james-monroe', site: 'George Washington’s Mount Vernon' },
  { title: 'Battle of Trenton', href: 'https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/battle-of-trenton', site: 'George Washington’s Mount Vernon' },
  { title: 'CARE reveals Hallee at a private event in Austin', href: 'https://www.prlog.org/13188469-care-reveals-hallee-health-and-wellness-superintelligence-at-private-event-in-austin.html', site: 'CARE via PRLog' },
  { title: 'Verses on the Prospect of Planting Arts and Learning in America', href: 'https://americainclass.org/wp-content/uploads/2014/02/2_BERKELEY-VERSES-ON-THE-PROSPECT-OF-PLANTING-ARTS-AND-LEARNING-IN-AMERICA.pdf', site: 'National Humanities Center' },
  { title: 'Westward the Course of Empire Takes Its Way', href: 'https://www.aoc.gov/explore-capitol-campus/art/westward-course-empire-takes-its-way', site: 'Architect of the Capitol' },
]

export default function TheInheritancePage() {
  return (
    <EssayShell
      title={TITLE}
      author="Jake Oswald"
      date="Revised December 2026"
      back="/thesis#philosophy"
      dek={DESCRIPTION}
      next={{
        section: 'Model',
        anchor: 'model',
        paragraphs: MODEL.intro,
        essay: { href: '/thesis/kings-and-cupbearers', title: 'Kings & Cupbearers' },
      }}
    >
      <P>
        In 1638 John Harvard, a Massachusetts minister, left half his estate and his entire library to the
        college that now bears his name.
      </P>
      <P>
        In 1764 Harvard Hall caught fire. By then the college had about 5,000 books. Some 400 escaped the fire.
        Students and faculty had checked them out.
      </P>
      <P>
        We run a venture studio affiliated with Austin Christian University. We intend to give a share of our profits
        to the university’s endowment. People understand why a university would want a share of a business.
        It takes a little longer to explain why we want an hour of the founder’s time every week.
      </P>

      <H2>What the West built</H2>
      <P>
        As late as 1820, an estimated one person in ten over the age of fifteen could read and write.
        Today nearly nine in ten can.
      </P>
      <P>
        Those are world figures. We can’t put the whole gain to the West’s account. We can say exactly what we
        admire about the minister in Charlestown. He thought enough of the education of people he would never meet
        to give them half of what he owned.
      </P>
      <P>
        We count the freedom to dispose of your property as you see fit among the great achievements of the West.
        As Christians we believe we’ll have to answer to God for what we see fit to do with it.
      </P>
      <P>
        On July 5, 1852, the Reverend Robert Raymond read the Declaration of Independence to an audience in
        Rochester, New York. They applauded. They had just heard that all men are created equal and that “they
        are endowed by their Creator with certain unalienable Rights.”
      </P>
      <P>
        Frederick Douglass then asked whether those principles extended to the people still held as property in
        the United States. The audience applauded him too. We like that detail. It makes it hard to maintain
        that a man has to choose between loving his country and holding it to its word.
      </P>

      <H2>Noon</H2>
      <Plate
        src={IMG + '3-consummation.jpg'}
        w={2048}
        h={1388}
        priority
        caption={<>Thomas Cole, <em>The Consummation of Empire</em>, 1835–36. New-York Historical Society.</>}
      />
      <P>
        Look at the bridge in the lower left. The ruler is crossing it in a procession. Someone has gone to the
        trouble of hanging garlands along the parapet.
      </P>
      <P>
        Thomas Cole painted this harbor five times. He chose noon for the third painting, when the city is at the
        height of its prosperity. To explain the series he quoted Byron:
      </P>
      <Quote cite="Lord Byron, Childe Harold’s Pilgrimage, as quoted by Thomas Cole">
        There is the moral of all human tales;
        <br />
        ’Tis but the same rehearsal of the past.
        <br />
        First Freedom and then Glory—when that fails,
        <br />
        Wealth, vice, corruption—barbarism at last.
      </Quote>
      <P>
        Sir John Glubb went so far as to put a number on it. He reckoned that a great power gets about 250 years.
        He gave Britain the years 1700 to 1950. He also conceded that the dates he picked were “largely arbitrary.”
        We wouldn’t date the end of the American republic by adding 250 to 1776.
      </P>
      <P>
        What worries us about the third painting is how much we like it. We’d gladly live in that city.
        We’d like to know who’s going to teach the next generation to build a bridge.
      </P>

      <H2>The evidence</H2>
      <P>
        An inheritance is easy to spend without appearing a dollar poorer. A college can live off gifts from people
        long dead. A company can live off a product its founder designed. Both can look prosperous for years after
        they’ve lost the ability to produce anyone like the founder.
      </P>
      <P>
        We depend on families and churches to pass on much of what we admire about John Harvard. We depend
        on schools to teach children to read the books. In the United States we have reason to worry about both jobs.
      </P>
      <P>
        <strong>Families.</strong> In 1980, 6% of Americans aged forty had never married. In 2021 the figure was 25%.
        Between 2007 and 2025, births per thousand women aged fifteen to forty-four fell 23%, according to
        provisional CDC data.
      </P>
      <P>
        <strong>Congregations.</strong> In 1999, 70% of American adults told Gallup they belonged to a church,
        synagogue or mosque. In 2020, 47% did. We care about membership because a child can spend years
        watching how the adults in a congregation treat one another.
      </P>
      <P>
        <strong>Schools.</strong> In 2024, 45% of American twelfth graders scored below the Basic level in math
        on the National Assessment of Educational Progress. In reading, 32% fell below Basic, up twelve percentage
        points from 1992.
      </P>
      <P>
        <strong>The federal budget.</strong> We’re leaving our children a considerable interest bill, too.
        The Congressional Budget Office projected more than a trillion dollars in net interest on the federal
        debt for fiscal 2026 alone.
      </P>
      <P>
        You can make a bad argument with good figures. Take the CDC’s finding that 40% of high school students
        reported persistent sadness or hopelessness in 2023. Leave out the 42% who said so in 2021 and it fits
        neatly into a story of uninterrupted decline.
      </P>
      <P>
        We can’t tell from a census how good a father a man will be, much less whether we’re due for Cole’s
        fourth painting. Look again at the bridge.
      </P>
      <Plate
        src={IMG + '4-destruction.jpg'}
        w={2048}
        h={1271}
        caption={<>Thomas Cole, <em>Destruction</em>, 1836. The fourth painting in the series.</>}
      />

      <H2>What we’ve lost confidence in</H2>
      <P>
        In 1964, 77% of Americans said they trusted the government in Washington to do the right thing most of the
        time or just about always. In September 2025, 17% did. We’d hesitate to prescribe a course in patriotism
        as the remedy. Washington could try earning some of that trust back.
      </P>
      <P>
        We have the same objection to telling young Americans to have more faith in free enterprise. Suppose a
        high school senior takes us up on our offer to work for course credit. The founder keeps what she builds.
        If he’s too busy to meet with her, she’s learned something about free enterprise that we’d have a hard time
        talking her out of.
      </P>
      <P>In 1978 Aleksandr Solzhenitsyn told the graduating class at Harvard:</P>
      <Quote cite="Aleksandr Solzhenitsyn, A World Split Apart">
        A decline in courage may be the most striking feature that an outside observer notices in the West today.
      </Quote>
      <P>
        He went on to single out the people in charge. We’d start there too. A founder has considerably more say
        than a high school senior over what happens in his company.
      </P>

      <H2>Building for what</H2>
      <P>
        We’re in business to make a profit. We’d like to make enough of one to put a sizable sum into ACU’s
        endowment. It would be convenient to think that settles our obligations to the people who help us earn it.
      </P>
      <P>
        John Winthrop’s <em>A Model of Christian Charity</em> is famous for the city upon a hill. Earlier in the
        same piece he considers a man who comes to you for a loan. You know he has no prospect of paying you back.
        Winthrop says to give him what he needs. The man asked for a loan. You know better than to make him one.
      </P>
      <P>
        We think Christ’s command to love our neighbor applies to the terms of the deal itself. Dorothy Sayers
        had a good description of the temptation to make him easier to live with:
      </P>
      <Quote cite="Dorothy L. Sayers, The Greatest Drama Ever Staged, 1938">
        We have very efficiently pared the claws of the Lion of Judah, certified him “meek and mild,” and recommended
        him as a fitting household pet for pale curates and pious old ladies.
      </Quote>
      <P>
        In our case, the person who ought to get the most expensive part of the deal is the student. She ought to
        get the attention of the person whose time the company can least afford to spare.
      </P>

      <H2>The last hour</H2>
      <P>
        On December 18, 1776, George Washington wrote to his brother Samuel about the state of his army. Most of
        the enlistments would expire within a fortnight. Unless he could recruit a new army in a hurry, he wrote,
        “I think the game is pretty near up.”
      </P>
      <P>
        On Christmas night James Monroe crossed the Delaware with the advance guard. At Trenton he took command
        when his captain was wounded. Monroe was eighteen.
      </P>
      <P>
        We have no desire to put an eighteen-year-old in Monroe’s circumstances. We do find it odd that we’re
        willing to let a student that age make a very expensive decision about where to go to college and reluctant
        to let him make a much less expensive mistake in one of our businesses.
      </P>
      <P>
        The great advantage of a semester is that there’s time to get the work wrong and do it over.
        If the founder first sees it at the final presentation, we’ve wasted that advantage.
      </P>

      <H2>Make building admirable again</H2>
      <P>
        Connor Dore came to us through Jupiter Christian School in Florida. He helped build HALLEE, the AI
        assistant for the CARE app. At a private event in Austin, CARE’s founder, Tevin Lucas, introduced
        HALLEE. Connor showed the audience how it worked.
      </P>
      <P>
        Tevin could have thanked the student team from the stage. We think sharing it was worth more.
        A classmate who wants to know how the thing works can ask Connor.
      </P>
      <P>
        We want young Christians to found companies for the glory of Christ and the good of their neighbors.
        We doubt we’ll persuade many of them to spend their lives that way if they have to take our word for
        what it looks like.
      </P>
      <P>
        The words <em>The Course of Empire</em> turn up in the last stanza of George Berkeley’s poem about
        America. Berkeley had quite a different ending in mind:
      </P>
      <Quote cite="George Berkeley, Verses on the Prospect of Planting Arts and Learning in America">
        Westward the course of empire takes its way;
        <br />
        The first four acts already past,
        <br />
        A fifth shall close the drama with the day;
        <br />
        Time’s noblest offspring is the last.
      </Quote>
      <Plate
        src={IMG + 'westward-leutze.jpg'}
        w={2200}
        h={1319}
        caption={<>Emanuel Leutze, <em>Westward the Course of Empire Takes Its Way</em>, Detail. Leutze took the title of his U.S. Capitol mural from Berkeley’s poem.</>}
      />
      <P>
        Cole’s fifth canvas is a ruin under the moon. Berkeley’s fifth act is the best of the five.
        We’re partial to Berkeley. We’d like to see what Connor does when it’s his company and a high school
        student asks for an hour of his time.
      </P>

      <Reading reading={READING} sources={SOURCES} />
    </EssayShell>
  )
}
