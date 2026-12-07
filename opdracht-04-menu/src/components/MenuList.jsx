import data from '../data.js'
import MenuItem from './MenuItem.jsx';
import { useState } from 'react';

const MenuList = () => {
    const [gerechten, setGerechten] = useState(data)
    return (
        <section className="menu-container">
            {gerechten.map((gerecht) => (
                <MenuItem
                    key={gerecht.id}
                    title={gerecht.title}
                    price={gerecht.price}
                    img={gerecht.img}
                    desc={gerecht.desc}
                />
            ))}
        </section>
    );
}
 
export default MenuList;