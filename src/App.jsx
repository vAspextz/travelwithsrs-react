import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import AddInfo from "./pages/AddInfo";
import Around from "./pages/Around";
import Bars from "./pages/Bars";
import Excursion from "./pages/Excursion";
import Faq from "./pages/Faq";
import Golf from "./pages/Golf";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Passport from "./pages/Passport";
import Resort from "./pages/Resort";
import Restaurants from "./pages/Restaurants";
import Spa from "./pages/Spa";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resort" element={<Resort />} />
        <Route path="resort/restaurants" element={<Restaurants />} />
        <Route path="resort/bar-lounges" element={<Bars />} />
        <Route path="resort/spa" element={<Spa />} />
        <Route path="resort/golff" element={<Golf />} />
        <Route path="playa-del-carmen" element={<Around />} />
        <Route path="optional-tours" element={<Excursion />} />
        <Route path="faq" element={<Faq />} />
        <Route path="passport" element={<Passport />} />
        <Route path="passport/add-info" element={<AddInfo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
