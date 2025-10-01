import { Link } from "react-router";

function Header() {
  return (
    <div className="bg-gray-500 text-white h-11">
      <ul className="flex justify-center space-x-10 text-xl pt-2">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/posts">Traditional Posts</Link>
        </li>
        <li>
          <Link to="/rq-posts">RQ Posts</Link>
        </li>
      </ul>
    </div>
  );
}

export default Header;
