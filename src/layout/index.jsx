import Container from '@/layout/Container'
import Navbar from '@/components/Navbar'

export function Layout({ child }) {
  return (
    <div className="layout">
      <Navbar />
      <Container >
        {child}
      </Container>
    </div>
  )
}
