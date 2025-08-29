import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { FavoritesContext } from '../contexts/FavoritesContext';

export default function RecipeCard({ recipe }) {
    const { isFavorite, addFavorite, removeFavorite } = useContext(FavoritesContext);

    const toggleFavorite = () => {
        isFavorite(recipe.id) ? removeFavorite(recipe.id) : addFavorite(recipe.id);
    };

    return (
        <Card className="h-100 d-flex flex-column justify-content-between">
            <Card.Img
                variant="top"
                src={recipe.image}
                alt={recipe.name}
                style={{height: '200px', objectFit: 'cover'}}
            />
            <Card.Body className="d-flex flex-column">
                <Card.Title>{recipe.name}</Card.Title>

                <div className="d-flex justify-content-between gap-2">
                    <Button 
                        className={isFavorite(recipe.id) ? 'remove-fav-btn' : 'add-fav-btn'}
                        onClick={toggleFavorite} 
                        size="sm"
                    >
                        {isFavorite(recipe.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                    </Button>

                    <Link to={`/recipe/${recipe.id}`}>
                        <Button variant="light" size="sm">View Details</Button>
                    </Link>
                </div>
            </Card.Body>
        </Card>
    );
}