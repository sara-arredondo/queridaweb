import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react'

import LayoutBase from "../components/LayoutBase";
import Home from "../views/Home";
import Servicios from "../views/Servicios";
import Manifiesto from  "../views/Manifiesto";
import Producciones from  "../views/Producciones";
import Nosotros from  "../views/Nosotros";
import Notes from  "../views/Notes";
import Login from "../views/Login";
import Cms from "../views/Cms"
import PrivateRoute from "./PrivateRoute";
import { publicMenu, cmsMenu } from "../config/NavMenus"


export default function Router() {

    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/cms" element={<PrivateRoute >  <LayoutBase menuItems={cmsMenu} /> <Cms /> </PrivateRoute>} />

                    <Route path="/" element={<LayoutBase menuItems={publicMenu}/>}>
                        <Route index element={<Home />} />
                        <Route path="/manifiesto" element={<Manifiesto />} />
                        <Route path="/servicios" element={<Servicios />} />
                        <Route path="/producciones" element={<Producciones />} />
                        <Route path="/nosotros" element={<Nosotros />} />
                        <Route path="/notes" element={<Notes/>} />
                    </Route>

                </Routes>
            </BrowserRouter>
        
        </div>
    )
}
