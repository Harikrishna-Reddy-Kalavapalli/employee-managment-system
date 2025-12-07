import React from 'react'
import axios from 'axios'
const login_API = 'http://localhost:6060/login/credentials';

class UserService
{
    isValidCredentials(user)
    {
        return axios.post(login_API,user);
    }
}
export default new UserService();
