import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";

// GET method
const fetchPosts = () => {
  return axios.get("http://localhost:4000/posts");
};

// POST method
const addPost = (post) => {
  return axios.post("http://localhost:4000/posts", post);
};

function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const { mutate } = useMutation({
    mutationFn: addPost,
    onMutate: async (newPost) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries(["posts"]);

      const previousPostData = queryClient.getQueryData(["posts"]);
      // Update cache
      queryClient.setQueryData(["posts"], (oldQueryData) => {
        const oldData = oldQueryData?.data || [];
        return {
          ...oldQueryData,
          data: [...oldData, { ...newPost, id: String(Date.now()) }],
        };
      });

      return {
        previousPostData,
      };
    },

    onError: (_error, _post, context) => {
      // Rollback if error
      if (context?.previousPostData) {
        queryClient.setQueryData(["posts"], context.previousPostData);
      }
    },

    onSettled: () => {
      // Always refetch
      queryClient.invalidateQueries(["posts"]);
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    const post = { title, body };
    mutate(post);
    setTitle("");
    setBody("");
  }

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
      <h1 className="text-lg text-center mt-10">Add Posts</h1>
      <div className="flex justify-center mt-8">
        <form onSubmit={handleSubmit}>
          <input
            className="border p-1"
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="border p-1"
            type="text"
            placeholder="Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button className="bg-gray-600 rounded-2xl p-2" type="submit">
            Add Post
          </button>
        </form>
      </div>
      {data?.data.map((post) => (
        <Link key={post.id} to={`/rq-posts/${post.id}`}>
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

export default AddPost;
