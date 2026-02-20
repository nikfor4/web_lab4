import { createStore } from 'redux';


const LOGIN = 'LOGIN';
const LOGOUT = 'LOGOUT';
const SET_POINTS = 'SET_POINTS'; 
const ADD_POINT = 'ADD_POINT';   


export const loginAction = (payload) => ({ type: LOGIN, payload });
export const logoutAction = () => ({ type: LOGOUT });


export const setPointsAction = (points) => ({ type: SET_POINTS, payload: points });
export const addPointAction = (point) => ({ type: ADD_POINT, payload: point });

const initialState = {
  isAuthenticated: localStorage.getItem('isAuth') === 'true',
  user: localStorage.getItem('user') || null,
  token: localStorage.getItem('token') || null,
  points: []
};


const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('user', action.payload.username);
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.username,
        token: action.payload.token
      };

    case LOGOUT:
      localStorage.clear();
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        points: [] 
      };

    case SET_POINTS:
      
      return {
        ...state,
        points: action.payload
      };

    case ADD_POINT:
    
      return {
        ...state,
        points: [action.payload, ...state.points]
      };

    default:
      return state;
  }
};

export const store = createStore(authReducer);