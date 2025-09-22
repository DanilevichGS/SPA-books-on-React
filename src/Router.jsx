import {BrowserRouter, Routes, Route} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import MainPage from "./Pages/MainPage";
import BookPage from "./Pages/BookPage";
import Settings from "./Pages/Settings";
import Favorite from "./Pages/Favorite";
import NotFound from "./Pages/NotFound";


const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<MainLayout />} path='/'>
                <Route element={<MainPage />} path="/" />
                <Route element={<BookPage />} path="/book/:id" />
                <Route element={<Settings />} path='/settings' />
                <Route element={<Favorite />} path="/favorite" />
            </Route>
            <Route element={<NotFound />} path="*" />
        </Routes>
    </BrowserRouter>
);


export default Router