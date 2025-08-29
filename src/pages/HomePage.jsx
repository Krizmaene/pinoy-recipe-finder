import { useState, useEffect } from "react";
import RecipeCard from '../components/recipeCard';
import recipesData from "../data/recipes.json";
import SearchBar from "../components/searchBar"; 
import { Container, Row, Col } from 'react-bootstrap';

export default function HomePage() {
    const [search, setSearch] = useState('');
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        setRecipes(recipesData);
    }, []);

    const filtered = recipes.filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <Container className="mt-4">
            <SearchBar search={search} setSearch={setSearch} />
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {filtered.map((r) => {
                    return (
                        <Col key={r.id}>
                            <RecipeCard recipe={r} />
                        </Col>
                    );
                })}
            </Row>
        </Container>
    );
}