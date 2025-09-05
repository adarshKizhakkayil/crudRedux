import { createContext, useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { adminAuth } from "../Auth/adminAuth";
import axios from "axios";
import Cookies from "js-cookie";
import { setAdminToken, updateAdmin } from '../slices/adminSlice'

const AdminContext = createContext(null);

const AdminProvider = ({ children }) => {
    const accessToken = useSelector((state) => state.adminToken);
    const dispatch = useDispatch();
    const [isAuth, setIsAuth] = useState(!!accessToken);

    useLayoutEffect(() => {
        const checkAdminAuth = async () => {
            const newAccessToken = await adminAuth(accessToken);
            if (newAccessToken) {
                dispatch(setAdminToken(newAccessToken));
                Cookies.set('adminAccessToken', newAccessToken);

                try {
                    const { data } = await axios.get('http://localhost:3000/admin/dashboard', {
                        headers: {
                            'Authorization': `Bearer ${newAccessToken}`
                        }
                    });

                    dispatch(updateAdmin(data.admin));
                } catch (error) {
                    if (error.response?.status === 401) {
                        checkAdminAuth();
                    } else {
                        console.error('Error fetching admin dashboard:', error);
                    }
                }
            } else {
                logout();
            }
        };
        checkAdminAuth();
    }, [isAuth]);

    const logout = () => {
        dispatch(setAdminToken(null));
        dispatch(updateAdmin(null));
        Cookies.remove('adminAccessToken');
        Cookies.remove('adminRefreshToken');
        setIsAuth(false);
    };

    return (
        <AdminContext.Provider value={{ isAuth, setIsAuth, logout }}>
            {children}
        </AdminContext.Provider>
    );
};

export { 
    AdminContext,
    AdminProvider,
};
