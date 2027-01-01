import { MENU_API } from "./constants";
import { useEffect, useState } from "react";

const useMenu = (id) => {
    const [menu, setMenu] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, [id]);

    const fetchMenu = async () => {
        const menuData = await fetch(MENU_API + id);
        const menu = await menuData.json();
        setMenu(menu.data);
    };

    return menu;
};

export default useMenu;
