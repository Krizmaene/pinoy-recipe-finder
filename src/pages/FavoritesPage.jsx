import { useContext } from 'react';
import recipesData from '../data/recipes.json';
import RecipeCard from '../components/recipeCard';
import { FavoritesContext } from '../contexts/FavoritesContext';
import { Container, Row, Col } from 'react-bootstrap';

export default function FavoritesPage() {
    const { favorites } = useContext(FavoritesContext);
    const favoriteRecipes = recipesData.filter((r) => favorites.includes(r.id));

    if (!favoriteRecipes.length) return <p>No favorite recipes yet.</p>;

    return (
        <Container className="mt-4">
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {favoriteRecipes.map((recipe) => (
                    <Col key={recipe.id}>
                        <RecipeCard recipe={recipe} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}