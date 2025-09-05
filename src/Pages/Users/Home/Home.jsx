import { useContext, useEffect, useState } from "react";
import Navbar from "../../../Components/Users/Navbar/Navbar";
import { UserContext } from "../../../Context/userContext";
import { useDispatch, useSelector } from "react-redux";
import EditModal from "../../../Components/Users/Edit/Uedit";
import "./Home.css";
import user_default_icon from "../../../assets/user_default_icon.png";
import { userAuth } from "../../../auth/userAuth";
import { setUserToken, updateUser } from "../../../slices/userSlice";
import Cookies from "js-cookie";
import { FaPencilAlt } from "react-icons/fa";
import axios from "axios"; // Import axios

const Home = () => {
    const userContext = useContext(UserContext);
    const dispatch = useDispatch();
    const userToken = useSelector((state) => state.user.userToken); // Ensure correct path
    const user = useSelector((state) => state.user.user); // Ensure correct path

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [inputs, setInputs] = useState({
        _id: '',
        name: '',
        email: ''
    });

    const [imageUrl, setImageUrl] = useState(user_default_icon);  
    const [imageBase64, setImageBase64] = useState('');
    const [isForm, setIsForm] = useState(false);

    useEffect(() => {
        if (!user) {
            const fetchUser = async () => {
                try {
                    const { data } = await axios.get("http://localhost:3000/user/profile", {
                        headers: {
                            Authorization: `Bearer ${userToken}`
                        }
                    });
                    dispatch(updateUser(data));
                } catch (error) {
                    console.error("Error fetching user data:", error);
                }
            };

            if (userToken) {
                fetchUser();
            }
        }
    }, [user, userToken, dispatch]);

    // ✅ Update inputs when user changes
    useEffect(() => {
        if (user && user._id) {
            setInputs({
                _id: user._id,
                name: user.name,
                email: user.email,
            });
            setImageUrl(user.imageUrl || user_default_icon);
        }
    }, [user]);

    const handleClose = () => {
        setIsEditModalOpen(false);
    };

    const handleOpen = () => {
        setIsEditModalOpen(true);
    };

    const handleForm = () => {
        setIsForm(!isForm);
    };

    const handleUpload = (event) => {
        const file = event.target.files ? event.target.files[0] : null;
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setImageUrl(reader.result);
                setImageBase64(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const obj = {
            id: user._id,
            name: inputs.name,
            email: inputs.email,
            image: imageBase64
        };
        const newAccessToken = await userAuth(userToken);
        if (newAccessToken) {
            dispatch(setUserToken(newAccessToken));
            Cookies.set('accessToken', newAccessToken);  // ✅ Ensure correct token name

            try {
                const response = await axios.put('http://localhost:3000/update', obj, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${newAccessToken}`
                    }
                });

                if (response.status === 401) {
                    alert('Unauthorized: Error when fetching');
                } else {
                    dispatch(updateUser(obj)); // ✅ Update Redux store with new user data
                    setInputs({
                        _id: obj.id,
                        name: obj.name,
                        email: obj.email
                    });
                    console.log(response.data.message);
                }
            } catch (error) {
                console.error('Error updating user:', error);
                alert('An error occurred while updating user information');
            }
        } else {
            userContext?.logout();
        }
    };

    return (
        <div>
            <Navbar  />
            <div className="home-div">
                <div className="profile-pic-container">
                    <img src={imageUrl} alt="User Profile" className="profile-pic" />
                    <FaPencilAlt className="edit-icon" onClick={handleForm} color="#333"/>
                </div>
                {isForm && 
                    <form onSubmit={handleSubmit}>
                        <input
                            type="file"
                            id="image-upload"
                            name="image"
                            onChange={handleUpload}
                        />
                        <button id="img-form-btn" type="submit">Upload</button>
                    </form>
                }
                <p>{inputs.name}</p>
                <p>{inputs.email}</p>
                <button onClick={handleOpen}>Edit</button>
            </div>
            {isEditModalOpen && <EditModal item={inputs} setInputs={setInputs} onClose={handleClose} />}
        </div>
    );
};

export default Home;
