import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

function InfiniteQueries() {
  const { data, isLoading, isError, error, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["fruits"],
      queryFn: ({ pageParam }) => {
        return axios.get(
          `http://localhost:4000/fruits?_limit=12&_page=${pageParam}`
        );
      },
      initialPageParam: 1,
      getNextPageParam: (_lastPage, allPages) => {
        if (allPages.length < 5) {
          return allPages.length + 1;
        } else {
          return undefined;
        }
      },
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [fetchNextPage, inView]);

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
      <div ref={ref} className="h-10 text-center">
        {isFetchingNextPage && "Loading..."}
      </div>
    </div>
  );
}

export default InfiniteQueries;
