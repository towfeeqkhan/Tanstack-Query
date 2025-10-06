import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router";

function PostsRQ() {
  //      PATH              Query Key

  //     /posts             ["posts"]
  //     /posts/1           ["posts", 1]
  //     /posts/tech        ["posts", "tech"]

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: () => {
      return axios.get("http://localhost:4000/posts");
    },
    // Polling
    // refetchInterval: 1000,
    // refetchIntervalInBackground: true,

    // disable fetch on mount
    enabled: false,
  });

  if (isLoading) {
    return <p className="text-lg text-center mt-10">Loading</p>;
  }

  if (isError) {
    return (
      <p className="text-red-500 text-lg text-center mt-10">{error.message}</p>
    );
  }

  return (
    <div>
      <h1 className="text-lg text-center mt-10">RQ Posts</h1>
      <button className="bg-red-500 p-2 rounded-2xl" onClick={refetch}>
        Fetch Post
      </button>
      {data?.data.map((post) => (
        <Link to={`/rq-posts/${post.id}`}>
          <div
            key={post.id}
            className="bg-gray-600 mb-5 w-[30%] p-6 mt-10 mx-auto"
          >
            <h3 className="text-xl font-bold">{post.title}</h3>
            <p>{post.body}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default PostsRQ;
