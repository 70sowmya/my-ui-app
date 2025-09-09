import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import './Extern.css';

import Display from './Display';
import App from './App';
import StateChange from './StateChange';
import Movie from './Movie';
import Count from './Count';
import Axiotodo from './Axiotodo';
import Ecommerce from './Ecommerce';
import MyReactTab from './MyReactTab';
import Onchangeselect from './Onchangeselect';
import Loginform from './Loginform';
import Header from './Header';
import Footer from './Footer';
import Usercard from './Usercard';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>

<Usercard name="sowmya" email="ps2004@gmail.com"></Usercard>
    </>
  
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
