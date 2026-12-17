import {NavLink} from "react-router";
export default function Navigation(){return <nav className="navigation"><NavLink to="/" end>Главная</NavLink><NavLink to="/products">Каталог</NavLink><NavLink to="/products/add">Добавить позицию</NavLink></nav>}
