// import './App.css'
// import { createBrowserRouter } from 'react-router-dom'
// import  Paste  from './component/Paste'
// import  ViewPaste  from './component/ViewPaste'
// import Home from './component/Home'
// import Navbar from './component/Navbar'
// import { RouterProvider } from 'react-router-dom'


// const router = createBrowserRouter(
//   [
//     {
//       path: '/',
//       element: 
//       <div className='mt-3'>
//         <Navbar />
//         <Home />
//       </div>
//     },
//     {
//       path: '/pastes',
//       element: 
//       <div>
//         <Navbar/>
//         <Paste/>
//       </div>
//     },
//     {
//       path: '/pastes/:id',
//       element: 
//       <div>
//         <Navbar/>
//         <ViewPaste/>
//       </div>
//     },
//   ]
// );
// function App() {

//   return (
//     <RouterProvider router={router}/>
//   )
// }

// export default App


import './App.css'
import { createBrowserRouter } from 'react-router-dom'
import  Paste  from './component/Paste'
import  ViewPaste  from './component/ViewPaste'
import Home from './component/Home'
import Navbar from './component/Navbar'
import { RouterProvider } from 'react-router-dom'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: 
      <div className="container mx-auto px-4 py-8">
        <Navbar />
        <Home />
      </div>
    },
    {
      path: '/pastes',
      element: 
      <div className="container mx-auto px-4 py-8">
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path: '/pastes/:id',
      element: 
      <div className="container mx-auto px-4 py-8">
        <Navbar/>
        <ViewPaste/>
      </div>
    },
  ]
);

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App