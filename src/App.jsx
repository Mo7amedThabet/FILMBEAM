import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Component/Layout/Layout';
import Movie from './Component/Movie/Movie';
import './App.css'

let routers=createBrowserRouter([
  {path:"",element:<Layout/>, children:[
    {index:true,element:<Movie/>},
  ]}
])

export default function App() {

  return <>

  <RouterProvider router={routers}/>
  
  </>
}
