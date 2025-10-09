import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

function InfiniteQueries() {
  const { data, isLoading, isError, error, fetchNextPage, hasNextPage } =
    useInfiniteQuery({
      queryKey: ["fruits"],
      queryFn: ({ pageParam }) => {
        return axios.get(
          `http://localhost:4000/fruits?_limit=5&_page=${pageParam}`
        );
      },
      initialPageParam: 1,
      getNextPageParam: (_lastPage, allPages) => {
        if (allPages.length < 10) {
          return allPages.length + 1;
        } else {
          return undefined;
        }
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

  return (
    <div className="text-center mt-6">
      {data.pages.map((page) => {
        return page.data.map((fruit) => {
          return (
            <p className="text-2xl" key={fruit.id}>
              {fruit.name}
            </p>
          );
        });
      })}
      <button
        className="bg-gray-700 mt-4 p-2 rounded-2xl cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
        onClick={fetchNextPage}
        disabled={!hasNextPage}
      >
        Load More
      </button>
    </div>
  );
}

export default InfiniteQueries;
