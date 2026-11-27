import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import './header.css';


const index = () => {
  return (
    <Navbar className='navbar-voto' variant="dark" >
        <Container>
            <Navbar.Brand href="#home">
              <a href='/'>
            <img
                alt=""
                src="/static/logos/LogoVI_horizontal_blanco.png"
                width="200"
                height="80"
                className="d-inline-block align-top"
            />
            </a>
            </Navbar.Brand>
        </Container>
    </Navbar>
  )
}

export default index
