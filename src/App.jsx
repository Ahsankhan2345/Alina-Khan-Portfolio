import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";


export default function App() {
return (
<div className="min-h-screen flex flex-col">
<Navbar />


<Routes>
<Route path="/" element={<Home />} />
<Route path="*" element={<div className='text-center py-20'>404 Not Found</div>} />
</Routes>


<Footer />
</div>
);
}