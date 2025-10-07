import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

function PaginatedQueries() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["fruits", page],
    queryFn: () => {
      return axios.get(`http://localhost:4000/fruits?_limit=5&_page=${page}`);
    },
    placeholderData: keepPreviousData, // keeps previous page data while loading next one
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
      {data.data.map((fruit) => (
        <p className="text-2xl" key={fruit.id}>
          {fruit.name}
        </p>
      ))}
      <div className="mt-4">
        <button
          className="bg-gray-700 p-2 rounded-2xl mr-3 cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page == 1 ? true : false}
        >
          Previous Page
        </button>
        <button
          className="bg-gray-700 p-2 rounded-2xl cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page == 10 ? true : false}
        >
          Next Page
        </button>
      </div>
    </div>
  );
}

export default PaginatedQueries;
