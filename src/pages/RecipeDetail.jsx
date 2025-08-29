import { useParams } from "react-router-dom";
import recipesData from '../data/recipes.json';
import { useContext, useState } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";
import { Button, Collapse } from 'react-bootstrap';

export default function RecipeDetail() {
    const { id } = useParams();
    const recipe = recipesData.find((r) => String(r.id) === id);
    const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);

    const [openIngredients, setOpenIngredients] = useState(false);
    const [openInstructions, setOpenInstructions] = useState(false);

    if (!recipe) return <p>Recipe not found.</p>;

    const toggleFavorite = () => {
        isFavorite(recipe.id) ? removeFavorite(recipe.id) : addFavorite(recipe.id);
    };

    return (
        <div className="d-flex justify-content-center mt-4">
            <div className="card" style={{ width: '22rem' }}>
                <img src={recipe.image} className="card-img-top fixed-recipe-img" alt={recipe.name} />
                <div className="card-body text-center">
                    <h5 className="card-title">{recipe.name}</h5>
                    <button 
                        className={`custom-fav-btn mb-3 ${isFavorite(recipe.id) ? 'remove-fav-btn' : 'add-fav-btn'} `}
                        onClick={toggleFavorite}
                    >
                        {isFavorite(recipe.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>

                    {/* Ingredients Collapse Button */}
                    <p className="collapse-buttons">
                        <button 
                            variant="light"
                            className="me-2"
                            onClick={() => setOpenIngredients(!openIngredients)}
                            aria-controls="ingredients-collapse"
                            aria-expanded={openIngredients}
                        >Ingredients</button>

                        {/* Instructions Collapse Button */}
                        <button 
                            variant="light"
                            onClick={() => setOpenInstructions(!openInstructions)}
                            aria-controls="instructions-collapse"
                            aria-expanded={openInstructions}
                        >Instructions</button>
                    </p>

                    <Collapse in={openIngredients}>
                        <ul className="list-group list-group-flush text-start mt-2"
                        id="ingredients-collapse">
                            {recipe.ingredients.map((item, idx) => (
                                <li key={idx} className="list-group-item">{item}</li>
                            ))}
                        </ul>
                    </Collapse>

                    <Collapse in={openInstructions}>
                        <ul className="list-group list-group-flush text-start mt-2" id="instruction-collapse">
                            {recipe.instructions.map((step, idx) => (
                                <li key={idx} className="list-group-item">{step}</li>
                            ))}
                        </ul>
                    </Collapse>
                </div>
            </div>
        </div>
    );
}