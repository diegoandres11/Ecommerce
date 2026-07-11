import {Container} from 'react-bootstrap';
import {Nav} from 'react-bootstrap';
import {Navbar} from 'react-bootstrap';
import logo2 from '../assets/logo2.png';
import { NavLink } from 'react-router-dom';


export default function NavBar() {
  return (
    <Navbar className='nav' expand="lg">
      <Container className='nav'>
        <Navbar.Brand as={NavLink} to="/" id='brand'>
          <img src={logo2} alt="logo" id='logo' />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse className='nav' id="basic-navbar-nav">
          <Nav className="me-auto">
            <div id='links'>
              <Nav.Link className='link-nav' as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link className='link-nav' as={NavLink} to="/category/S">Talla S</Nav.Link>
              <Nav.Link className='link-nav' as={NavLink} to="/category/L">Talla L</Nav.Link>
            </div>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

