import Navbar from "./components/Navbar"
import Container from "./layout/Container"
import './assets/global-styles/index.css'


function App() {
  return (
    <div>
      <Navbar />
      <Container>
        <h1>Welcome to Lunaria</h1>
        <p>Your gateway to the stars.</p>
      </Container>
    </div>
  )
}

export default App
