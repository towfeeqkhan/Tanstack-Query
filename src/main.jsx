import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router";
import Home from "./components/Home.jsx";
import PostsTraditional from "./components/PostsTraditional.jsx";
import PostsRQ from "./components/PostsRQ.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetailsRQ from "./components/PostDetailsRQ.jsx";
import PaginatedQueries from "./components/PaginatedQueries.jsx";
import InfiniteQueries from "./components/InfiniteQueries.jsx";
import AddPost from "./components/AddPost.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      <Route path="posts" element={<PostsTraditional />} />
      <Route path="rq-posts" element={<PostsRQ />} />
      <Route path="rq-posts/:postId" element={<PostDetailsRQ />} />
      <Route path="paginated-fruits" element={<PaginatedQueries />} />
      <Route path="infinite-fruits" element={<InfiniteQueries />} />
      <Route path="add-post" element={<AddPost />} />
    </Route>
  )
);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);
