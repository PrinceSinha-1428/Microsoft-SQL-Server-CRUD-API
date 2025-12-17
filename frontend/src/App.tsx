import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navbar/>
      <Header/>
      <Toaster/>
    </div>
  );
}

export default App;
