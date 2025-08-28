import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Home from "./views/Home";
import Admin from "./views/Admin";
import Owner from "./views/Owner";
import User from "./views/User";
import Layout from "./components/Layout";
import UserForm from "./views/UserForm";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "admin", element: <Admin /> },
      { path: "admin/create", element: <UserForm isEdit={false} /> },
      { path: "admin/:userId/edit", element: <UserForm isEdit={true} /> },
      { path: "owner", element: <Owner /> },
      { path: "user", element: <User /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
