import { Outlet } from "react-router";
import Home from "./components/Home";
import PostsTraditional from "./components/PostsTraditional";
import Header from "./components/Header";

function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Header />
      <Outlet />
    </div>
  );
}

export default App;
