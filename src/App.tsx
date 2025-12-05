import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTemplate } from "@providers/useTemplate";
import Home from "@pages/Home";
import Page1 from "@pages/Page1";
import Page2 from "@pages/Page2";

function App() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { template, setTemplate } = useTemplate();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/page1" element={<Page1/>} />
        <Route path="/page2" element={<Page2/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
