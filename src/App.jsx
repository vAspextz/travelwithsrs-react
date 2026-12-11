import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { UNRECOVERED_PAGES } from "./data/links";
import ContentPage from "./pages/ContentPage";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import TripGridPage from "./pages/TripGridPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {UNRECOVERED_PAGES.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<ContentPage title={page.title} note={page.note} />}
          />
        ))}
        <Route path="trip-grid" element={<TripGridPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
