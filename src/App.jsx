import { BrowserRouter, Routes, Route } from "react-router-dom";

import Glxavor from "./glxavor.jsx";
import Mermasin from "./mermasin.jsx";
import Carayutyunner from "./carayutyunner.jsx";
import Qartez from "./qartez.jsx";
import Tnakner from "./tnakner.jsx";
import Zexcher from "./zexcher.jsx";
import Framehouses from "./framehouses.jsx";
import Axmukicheru from "./axmukicheru.jsx";
import Lchiapin from "./lchiapin.jsx";
import Pakloxavazan from "./pakloxavazan.jsx";
import Pahanjvac from "./pahanjvac.jsx";
import Shqextesaran from "./shqextesaran.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Glxavor />} />
                <Route path="/mermasin" element={<Mermasin />} />
                <Route path="/carayutyunner" element={<Carayutyunner />} />
                <Route path="/qartez" element={<Qartez />} />
                <Route path="/tnakner" element={<Tnakner />} />
                <Route path="/zexcher" element={<Zexcher />} />
                <Route path="/framehouses" element={<Framehouses />} />
                  <Route path="/axmukicheru" element={<Axmukicheru />} />
                   <Route path="/lchiapin" element={<Lchiapin />} />
                     <Route path="/pakloxavazan" element={<Pakloxavazan />} />
                       <Route path="/pahanjvac" element={<Pahanjvac />} />
                         <Route path="/shqextesaran" element={<Shqextesaran />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
