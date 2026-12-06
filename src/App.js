import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Calender from "./pages/Calender";
import ECommerce from "./pages/ECommerce";
import Profile from "./pages/Profile";
import Forms from "./pages/Forms";
import Tables from "./pages/Tables";
import Settings from "./pages/Settings";
import Charts from "./pages/Charts";
import UIElements from "./pages/UIElements";
import Authentication from "./pages/Authentication";

const App = () => (
  <Routes>
    <Route path="/" element={<Layout />} />
    <Route path="/Layout" element={<Layout />} />
    <Route path="/Calender" element={<Calender />} />
    <Route path="/ecommerce" element={<ECommerce />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/forms" element={<Forms />} />
    <Route path="/tables" element={<Tables />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/charts" element={<Charts />} />
    <Route path="/ui-elements" element={<UIElements />} />
    <Route path="/auth" element={<Authentication />} />
  </Routes>
);

export default App;