import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../contexts/FavoritesContext';
import { Navbar, Nav, Container } from 'react-bootstrap';

export default function Header() {
    const { favorites } = useContext(FavoritesContext);
    
    return (
        <Navbar expand="lg" className="custom-navbar mb-4 px-3 py-2">
            <Container fluid className="p-1">
                <Navbar.Brand as={Link} to="/">Pinoy Recipe Finder</Navbar.Brand>
                <Nav className="ms-auto">
                    <Nav.Link as={Link} to="/" className="nav-link-custom">Home</Nav.Link>
                    <Nav.Link as={Link} to="/favorites" className="nav-link-custom">Favorites ({favorites.length})</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
}