import axios from "axios";
import { useEffect, useState } from "react";

function PostsTraditional() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await axios.get("http://localhost:4000/posts");
        setPosts(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (isLoading) {
    return <p className="text-lg text-center mt-10">Loading</p>;
  }

  if (error) {
    return (
      <p className="text-red-500 text-lg text-center mt-10">{error.message}</p>
    );
  }

  return (
    <div>
      <h1 className="text-lg text-center mt-10">Posts</h1>
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-gray-600 mb-5 w-[30%] p-6 mt-10 mx-auto"
        >
          <h3 className="text-xl font-bold">{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostsTraditional;
