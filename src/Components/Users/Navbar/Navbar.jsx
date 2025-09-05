import { useContext } from "react";
import { UserContext } from "../../../Context/userContext";
import { userAuth } from "../../../auth/userAuth";


const Navbar = () => {

    const userContext = useContext(UserContext);
    const handleLogout = () => {
        userContext?.logout();
    }
    return (
        <div className="navbar">
            <div className="navbar-left">
                <h3>Welcome  miracle</h3>
            </div>
            <div>
                <p>{}</p>
            </div>
            <div className="navbar-right">
                <button onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default Navbar;