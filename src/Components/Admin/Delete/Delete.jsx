import { useSelector } from "react-redux";
import { useState } from "react";
import axios from "axios"; // Import axios
import './Delete.css';

const DeleteModal = ({ item, onClose, onUserDelete }) => {
    const adminToken = useSelector((state) => state.adminToken);
    const [error, setError] = useState('');

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:3000/admin/remove`, {
                params: { userId: item._id }, // Axios uses `params` for query strings
                headers: {
                    'Authorization': `Bearer ${adminToken}`,
                },
            });

            onUserDelete(item._id);
            onClose();
        } catch (err) {
            setError('Error deleting user');
            console.error("Delete error:", err);
        }
    };

    return (
        <>
            <div className="modalc-overlay" onClick={onClose}></div>
            <div className="modalc">
                <h1>Are you sure you want to delete {item.name}?</h1>
                <p>{error}</p>
                <div className="modal-actions">
                    <button className="delete-btn" onClick={handleDelete}>Delete</button>
                    <button className="cancel-btn" onClick={onClose}>Cancel</button>
                </div>
            </div>
        </>
    );
};

export default DeleteModal;
