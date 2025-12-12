// client/src/App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { SensorPage } from "./pages/SensorPage";
import { SensorFormPage } from "./pages/SensorFormPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <header className="navbar">
          <div className="navbar-logo">
            <div className="navbar-logo-icon">
              <span>S</span>
            </div>
            <div className="navbar-title">
              <span className="navbar-title-main">Sensores Dashboard</span>
            </div>
          </div>
          <div className="navbar-pill">
            <span>API: /sensores/api/v1/sensor/</span>
          </div>
        </header>

        <main className="app-main">
          <div className="page-container">
            <Routes>
              <Route path="/sensor" element={<SensorPage />} />
              <Route path="/sensor-create" element={<SensorFormPage />} />
              <Route path="/sensor/:id" element={<SensorFormPage />} />
              {/* raíz redirige a /sensor */}
              <Route
                path="/"
                element={
                  <SensorPage />
                }
              />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
