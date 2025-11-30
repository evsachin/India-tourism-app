import { Route, Routes } from "react-router-dom";
import SiteNavbar from "./components/SiteNavbar";
import Home from "./components/Home";
import DestinationDetails from "./components/DestinatioDetails";
import ContactForm from "./components/ContactForm";
import DestinationList from "./components/DestinationList";

export default function App() {
  return (
      <>
        <SiteNavbar/>
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/destinations" element={<DestinationList/>}/>
            <Route path="/destination/:id" element={<DestinationDetails/>}/>
            <Route path="/contact" element={<ContactForm/>}/>
          </Routes>

        </div>
      </>
  )
}
