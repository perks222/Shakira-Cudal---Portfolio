import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <PageHeader label="404" title="This page doesn't exist." intro="The link may be broken or the page may have moved.">
      <Button to="/">Back to home</Button>
    </PageHeader>
  )
}
