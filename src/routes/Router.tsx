import { createBrowserRouter } from "react-router-dom";
import App from "@/App";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", lazy: async () => ({ Component: (await import("@/pages/home/home")).default }) },
      { path: "comments", lazy: async () => ({ Component: (await import("@/pages/Comments/CommentsPage")).default }) },
      { path: "discount", lazy: async () => ({ Component: (await import("@/pages/Discounts/DiscountsPage")).default }) },
      { path: "orders", lazy: async () => ({ Component: (await import("@/pages/Orders/OrdersPage")).default }) },
      { path: "users", lazy: async () => ({ Component: (await import("@/pages/Users/UsersPage")).default }) },
      { path: "products", lazy: async () => ({ Component: (await import("@/pages/Products/ProductsPage")).default }) },
    ],
  },
]);
