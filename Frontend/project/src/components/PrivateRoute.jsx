import React from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';

const PrivateRoute = ({ children }) => {
    const token = Cookies.get("token");

    const isLoggedIn = token ? true : false;

    return isLoggedIn ? <Navigate to="/Dashboard" /> : children;
};

export default PrivateRoute;
