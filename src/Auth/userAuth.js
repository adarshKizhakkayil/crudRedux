import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import axios from "axios";

const isTokenExpired = (token) => {
    if (!token) return true;
    const decodedStr = jwtDecode(token);
    return decodedStr.exp * 1000 < Date.now();
};

async function refreshToken() {
    const refreshToken = Cookies.get("refreshToken");
    if (refreshToken) {
        try {
            const resp = await axios.post("http://localhost:3000/refresh_token", {}, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${refreshToken}`,
                },
            });
            return resp.status === 401 ? null : resp.data.newAccessToken;
        } catch (err) {
            console.error(err);
            return null;
        }
    }
    return null;
}

export const verifyToken = async (accessToken) => {
    try {
        const resp = await axios.post("http://localhost:3000/verify_token", {}, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
        });
        if (resp.status === 401) {
            const newAccessToken = await refreshToken();
            return newAccessToken || null;
        }
        return accessToken;
    } catch (err) {
        console.error(err);
        return null;
    }
};

export async function userAuth(accessToken) {
    if (isTokenExpired(accessToken)) {
        return await refreshToken();
    }
    return await verifyToken(accessToken);
}
