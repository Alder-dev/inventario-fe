import { BrowserRouter } from "react-router";
import NavbarMenu from "./components/NavbarMenu";
import AppRoutes from "./AppRoutes";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <NavbarMenu />
          <main className="container mx-auto flex-fill">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;