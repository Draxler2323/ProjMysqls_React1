import React from 'react'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'
function NavBars() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">AZED</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/bayeur">Bayeur</Nav.Link>
            <Nav.Link href="/initFonct">Initialise Fonction</Nav.Link>
            <Nav.Link href="/salarie">Salaries</Nav.Link>
            <Nav.Link href="/salprime">Prime des Salaries</Nav.Link>
            <Nav.Link href="/salfonction">Les Fonctions des salaries</Nav.Link>
          </Nav> 
        </Container>
      </Navbar>

    </>
  )
}

export default NavBars
