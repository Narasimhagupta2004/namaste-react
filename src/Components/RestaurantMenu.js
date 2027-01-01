import { useParams } from 'react-router-dom' 
import useMenu from '../utils/useMenu';

const RestaurantMenu = () => {
    const { id } = useParams();

    const menu = useMenu(id);
    
    if (!menu?.cards) {
      return <h1>Loading...</h1>;
    }
    const resName = menu.cards[0].card.card.text;
    
    return (
        
        <div>
            <h1>This is my restaurant Menu { resName}</h1>
        </div>
    )
    
}

export default RestaurantMenu;