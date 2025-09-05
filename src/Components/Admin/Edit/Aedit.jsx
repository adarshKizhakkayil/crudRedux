import React, { useContext, useState } from "react";
import axios from "axios";
import { adminAuth } from "../../../auth/adminAuth";
import { AdminContext } from "../../../context/adminContext";
import { useDispatch, useSelector } from "react-redux";
import { setAdminToken} from '../../../slices/adminSlice'
import Cookies from "js-cookie";
import './Edit.css';

const EditModal = ({ item, onClose, onUserUpdate }) => {
    const adminContext = useContext(AdminContext);
    const adminToken = useSelector((state) => state.adminToken);
    const dispatch = useDispatch();
    
    const { _id, name: initialName, email: initialEmail } = item;
    const [input, setInput] = useState({
        _id,
        name: initialName,
        email: initialEmail,
    });

    const updateInput = (event) => {
        const { name, value } = event.target;
        setInput((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const updateSubmit = async (event) => {
        event.preventDefault();
        const obj = {
            id: _id,
            name: input.name,
            email: input.email,
        };

        try {
            const newAccessToken = await adminAuth(adminToken);
            if (newAccessToken) {
                dispatch(setAdminToken(newAccessToken));
                Cookies.set('adminAccessToken', newAccessToken);

                const { data } = await axios.put('http://localhost:3000/admin/update', obj, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${newAccessToken}`,
                    },
                });

                console.log(data.message);
                onUserUpdate({ _id, name: input.name, email: input.email });
                onClose();
            } else {
                adminContext?.logout();
            }
        } catch (error) {
            console.error("Error updating user:", error);
            alert('Error updating user');
        }
    };

    return (
        <>
            <div className="modalc-overlay" onClick={onClose}></div>
            <div className="modalc">
                <h1>Edit User</h1>
                <form onSubmit={updateSubmit}>
                    <input type="hidden" name="id" value={input._id} />
                    <input
                        type="text"
                        name="name"
                        onChange={updateInput}
                        value={input.name}
                        placeholder="Name"
                    />
                    <input
                        type="email"
                        name="email"
                        onChange={updateInput}
                        value={input.email}
                        placeholder="Email"
                    />
                    <button type="submit">Submit</button>
                </form>
                <div className="modal-actions">
                    <button className="cancel-btn" onClick={onClose}>Close</button>
                </div>
            </div>
        </>
    );
};

export default EditModal;
