import axios from 'axios';
import router from '../router';
import { stat } from 'fs';
import jwt from 'jsonwebtoken';



const state = {
    token: localStorage.getItem('token') || '',
    user: {},
    status: '' 
};

const getters = {
    isLoggedIn: state => !!state.token,
    authState: state => state.status,
    user: state => state.user
};


const actions = {

    async login({ commit }, user) {
        commit('auth_request');
        let res = await axios.post('http://localhost:3000/api/users/login', user);
   //     console.log(res.data)
        if(res.data.success) {
            const token = res.data.token;
            const user = res.data.user;

            localStorage.setItem('token', token);
            const dectoken = jwt.decode(token);
       //     console.log(dectoken);
            axios.defaults.headers.common['Authorization'] = token;
            
            commit('auth_success', token, user)

            

    } 
    return res;
},


    async logout({commit}){
        await localStorage.removeItem('token');
        commit('logout');
        delete axios.defaults.headers.common['Authorization'];
        router.push('/');
        return

    }
};

const mutations = {
    auth_request(state){
        state.status = 'loading'
    },
    auth_success(state, token, user) {
        state.token = token,
        state.user = user,
        state.status = 'success'
    },
    logout(state){
        state.token = '',
        state.user = '',
        state.status = ''
    }
}


export default {
    state,
    getters,
    actions,
    mutations
};