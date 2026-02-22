import React from 'react';
import { createBrowserRouter } from "react-router-dom";
import MainOutlet from './MainOutlet';
import Profile from './Profile';
import Users from './Users';

    const route = createBrowserRouter([
        {
          path: "/",
          element: <MainOutlet/>,
          children:[
           { index: true , element: <div>hello from main</div> },
           {path:"profile", element:<Profile/> },
           {path:"user", element:<Users/> }
          ]
        }
    ]);
   

export default route