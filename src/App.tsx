import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import {router} from "../src/services/router"
import { RouterProvider } from 'react-router-dom';


function App() {


  return (
  
    <>
    <ToastProvider>
    <RouterProvider router={router}/>
    </ToastProvider>
    </>
  );
}

export default App;
