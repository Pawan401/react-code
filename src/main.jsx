import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider,createRoutesFromElements,Route } from 'react-router-dom'
import About from "./components/About.jsx";
import Contact from "./components/Contact";
import Login from "./components/Login.jsx";
import Cart from "./components/Cart.jsx";
import Home from './components/Home.jsx'
import ErrorPage from './components/ErrorPage.jsx'
import {productsLoader} from './components/Home.jsx'
// sencond way routing and preferable it in complex application or real application
const routes = createRoutesFromElements(
  <Route path="/" element={<App />} errorElement={<ErrorPage />}>
    <Route index element={<Home />} loader={productsLoader} />
    <Route path="home" element={<Home />} loader={productsLoader}/>
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
    <Route path="login" element={<Login />} />
    <Route path="cart" element={<Cart />} />
  </Route>
);
const appRouter = createBrowserRouter(routes);
// this is 1st way routing to use for simple application
// const appRouter = createBrowserRouter(routes);
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "/home",
//         element: <Home />,
//       },
//       {
//         path: "/about",
//         element: <About />,
//       },
//       {
//         path: "/contact",
//         element: <Contact />,
//       },
//       {
//         path: "/login",
//         element: <Login />,
//       },
//       {
//         path: "/cart",
//         element: <Cart />,
//       }
//     ]
//   },

// ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}></RouterProvider>
  </StrictMode>,
)
