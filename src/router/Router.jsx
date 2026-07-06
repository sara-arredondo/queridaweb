import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react'

import LayoutBase from "../components/LayoutBase";
import Home from "../views/Home";
import Servicios from "../views/Servicios";
import Manifiesto from  "../views/Manifiesto";
import Producciones from  "../views/Producciones";
import DetailProject from "../views/DetailProject";
import Nosotros from  "../views/Nosotros";
import Notes from  "../views/Notes";
import UnderConstruction from "../views/UnderConstruction";

import Login from "../views/Login";
import Cms from "../views/Cms"
import PrivateRoute from "./PrivateRoute";
import { publicMenu, cmsMenu } from "../config/NavMenus"
import CmsShell from "../components/CsmShell";

import SeedProjects from "../views/SeedProjects";


export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/cms" element={
            <PrivateRoute>
              <LayoutBase menuItems={cmsMenu} />
            </PrivateRoute>
          }
        >
          <Route element={<CmsShell />}>
            <Route index element={<Cms />} />
          </Route>
        </Route>

        {/* Sitio público */}
        <Route path="/" element={<LayoutBase menuItems={publicMenu} />}>
          <Route index element={<Home />} />
          <Route path="manifiesto" element={<Manifiesto />} />
          <Route path="servicios" element={<UnderConstruction />} />

          <Route path="proyectos">
            <Route index element={<Producciones />} />
            <Route path=":slug" element={<DetailProject />} />
          </Route>

          <Route path="nosotros" element={<UnderConstruction />} />
          <Route path="notes" element={<UnderConstruction />} />

   
        </Route>
      </Routes>
    </BrowserRouter>
  );
}