import { useParams } from "react-router-dom";
import useMenu from "../utils/useMenu";

const RestaurantMenu = () => {
    const { id } = useParams();
    const menu = useMenu(id);

    if (!menu) return <h1>Loading...</h1>;

    const resName = menu.cards[0]?.card.card.text;
    const group = menu.cards.find(item => item.groupedCard);
    const categories = group?.groupedCard.cardGroupMap.REGULAR.cards || [];
    const items = categories.flatMap(item => item.card.card.itemCards || []);

    if (!items.length) return <p>Menu unavailable.</p>;

    return (
        <div>
            <h1>{resName}</h1>
            <ul>
                {items.map(item => {
                    const { id, name, price, defaultPrice, description } = item.card.info;
                    return (
                        <li key={id}>
                            <h3>{name}</h3>
                            <p>₹{(price ?? defaultPrice) / 100}</p>
                            <p>{description}</p>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default RestaurantMenu;
