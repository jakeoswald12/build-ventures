import BqLayout from '../../bq/layout'

/** /bq2 sits inside BQ's own layout (its styles and analytics), like /bq. */
export default function Bq2Layout({ children }: { children: React.ReactNode }) {
  return <BqLayout>{children}</BqLayout>
}
