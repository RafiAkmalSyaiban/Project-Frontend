import Navbar from "./components/navbar";
import { ClientPage } from "./pages/ClientPage";
import Approuter from "./router";

function App() {
  return (
    <>
      <Navbar />
      <Approuter />
      <ClientPage/>
    </>
  );
}

export default App;
