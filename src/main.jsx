import { StrictMode } from 'react'
import React from "react";
import ReactDOM from 'react-dom/client';
import './index.css'
import App from './App.jsx'
import 'antd/dist/reset.css'
import store from './store/rootReducer.js'
import { Provider } from 'react-redux'
import { BrowserRouter } from "react-router-dom"; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}> {/* Wrap Redux */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

