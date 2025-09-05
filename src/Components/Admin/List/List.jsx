import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import DeleteModal from "../Delete/Delete";
import EditModal from "../Edit/Aedit";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { AdminContext } from "../../../context/adminContext";
import { adminAuth } from "../../../auth/adminAuth";
import { setAdminToken } from '../../../slices/adminSlice'
import Cookies from "js-cookie";
import user_default_icon from '../../../assets/user_default_icon.png';
import './List.css';

const UserList = () => {

  
    const count = useSelector(state => state.counter.count);



    const accessToken = useSelector((state) => state.adminToken);
    const dispatch = useDispatch();
    const adminContext = useContext(AdminContext);
    const [users, setUsers] = useState(null);
    const [isEditUserId, setIsEditUserId] = useState(null);
    const [isDeleteUserId, setIsDeleteUserId] = useState(null);
    const [search, setSearch] = useState('');
    const [filteredUsers, setFilteredUsers] = useState([]);

    useLayoutEffect(() => {
        const fetchUserList = async () => {
            try {
                const newAccessToken = await adminAuth(accessToken);
                if (newAccessToken) {
                    dispatch(setAdminToken(newAccessToken));
                    Cookies.set('adminAccessToken', newAccessToken);

                    const { data } = await axios.get('http://localhost:3000/admin/users', {
                        headers: {
                            'Authorization': `Bearer ${newAccessToken}`,
                        },
                    });

                    setUsers(data.users);
                    setFilteredUsers(data.users);
                } else {
                    adminContext?.logout();
                }
            } catch (error) {
                console.error("Error fetching users:", error);
                alert('Error fetching users');
            }
        };

        fetchUserList();
    }, [accessToken, dispatch, adminContext]);

    useEffect(() => {
        if (users) {
            const result = users.filter(item => 
                item.name.toLowerCase().startsWith(search.toLowerCase()) || 
                item.email.toLowerCase().startsWith(search.toLowerCase())
            );
            setFilteredUsers(result);
        }
    }, [search, users]);

    const handleSearch = (event) => {
        setSearch(event.target.value);
    };

    const handleUserUpdate = (updatedUser) => {
        setUsers((prevUsers) => prevUsers?.map(user => user._id === updatedUser._id ? updatedUser : user) || []);
    };

    const handleUserDelete = (userId) => {
        setUsers((prevUsers) => prevUsers?.filter(user => user._id !== userId) || []);
    };

    return (
        <div className="user-list-container">
            <form onSubmit={(e) => e.preventDefault()}>
                <input
                    type="search"
                    name="search"
                    value={search}
                    onChange={handleSearch}
                    placeholder="Enter something..."
                />
                <button>Search</button>
            </form>
            <div className="user-cards">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((item) => (
                        <div className="user-card" key={item._id}>
                            <img src={item.imageUrl ? item.imageUrl : user_default_icon} alt={item.name} className="admin-img"/>
                            <p>{item.name}</p>
                            <p>{item.email}</p>
                            <div className="user-card-actions">
                                <button className="edit-btn" onClick={() => setIsEditUserId(item._id)}>Edit</button>
                                <button className="delete-btn" onClick={() => setIsDeleteUserId(item._id)}>Delete</button>
                            </div>
                            {isEditUserId === item._id && (
                                <EditModal
                                    item={item} 
                                    onClose={() => setIsEditUserId(null)} 
                                    onUserUpdate={handleUserUpdate} 
                                />
                            )}
                            {isDeleteUserId === item._id && (
                                <DeleteModal
                                    item={item} 
                                    onClose={() => setIsDeleteUserId(null)} 
                                    onUserDelete={handleUserDelete} 
                                />
                            )}
                        </div>
                    ))
                ) : (
                    <p>No users</p>
                )}
            </div>
        </div>
    );
};

export default UserList;
