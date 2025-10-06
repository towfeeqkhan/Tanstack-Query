import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router";

function PostDetailsRQ() {
  const { postId } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => {
      return axios.get(`http://localhost:4000/posts/${postId}`);
    },
  });

  if (isLoading) {
    return <p className="text-lg text-center mt-10">Loading</p>;
  }

  if (isError) {
    return (
      <p className="text-red-500 text-lg text-center mt-10">{error.message}</p>
    );
  }

  const { title, body } = data.data;

  return (
    <div className="bg-gray-600 mb-5 w-[30%] p-6 mt-10 mx-auto">
      <h1 className="text-3xl">{title}</h1>
      <p className="mt-4 text-xl">{body}.</p>
    </div>
  );
}

export default PostDetailsRQ;
