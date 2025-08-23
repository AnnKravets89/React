import './Menu.css';
import {Link} from "react-router-dom";

const Menu = () => {
    return (
        <div>
            <ul>
                <li><Link to={'users'}>Users</Link></li>
                <li><Link to={'users/1'}>User 1</Link></li>
                <li><Link to={'posts'}>Posts</Link></li>
                <li><Link to={'posts/1'}>Post 1</Link></li>
            </ul>
        </div>
    );
};

export default Menu;
