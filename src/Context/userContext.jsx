import React, { createContext, useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userAuth } from "../auth/userAuth";
import { setUserToken, updateUser } from '../slices/userSlice'
import Cookies from "js-cookie";
import axios from "axios"; // Import axios

const UserContext = createContext(null);

const UserProvider = ({children}) => {

    const accessToken = useSelector((state) => state.userToken);
    console.log(accessToken);
    const dispatch = useDispatch();

    const [isAuth, setIsAuth] = useState(accessToken ? true : false);

    useLayoutEffect(() => {
        const checkUserAuth = async() => {
            const newAccessToken = await userAuth(accessToken);
            if(newAccessToken){
                dispatch(setUserToken(newAccessToken));
                Cookies.set('accessToken',newAccessToken);

                try{
                    const res = await axios.get('http://localhost:3000/home', {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${newAccessToken}`,
                        }
                    });

                    if (res.status === 401) {
                        checkUserAuth();
                    } else {
                        dispatch(updateUser(res.data.user));
                    }
                } catch (err) {
                    console.error('Error fetching user home:', err);
                }
            } else {
                logout();
            }
        }
        checkUserAuth();
    }, [isAuth, accessToken, dispatch, userAuth]);

    const logout = () => {
        dispatch(updateUser(null));
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        setIsAuth(false);
    }

    return (
        <UserContext.Provider value={{ isAuth, setIsAuth, logout }}>
            {children}
        </UserContext.Provider>
    )
}

export {
    UserContext,
    UserProvider
}
