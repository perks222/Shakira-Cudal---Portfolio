import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'

// Placeholder. The full home page is built in a later step.
export default function Home() {
  return (
    <PageHeader label="Digital Portfolio" title="Home page coming next.">
      <Button to="/resume">View resume</Button>
      <Button to="/internship" variant="secondary">
        Internship work
      </Button>
    </PageHeader>
  )
}
