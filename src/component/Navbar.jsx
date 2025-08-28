// import React from 'react'
// import { NavLink } from 'react-router-dom'
// const Navbar = () => {
//   return (
//     <div className='flex flex-row gap-4 place-content-evenly'>
//       <NavLink  
//         to={'/'}
//       >
//         Home
//       </NavLink>
//       <NavLink to={'/pastes'}>
//         Pastes
//       </NavLink>
//     </div>
//   )
// }

// export default Navbar


import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center gap-8 py-4 bg-gray-800 rounded-xl mb-8 shadow-lg'>
      <NavLink 
        to={'/'}
        className={({isActive}) => 
          `px-6 py-2 rounded-lg font-medium transition-colors ${
            isActive 
              ? 'bg-blue-100 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`
        }
      >
        Home
      </NavLink>
      <NavLink 
        to={'/pastes'}
        className={({isActive}) => 
          `px-6 py-2 rounded-lg font-medium transition-colors ${
            isActive 
              ? 'bg-blue-300 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`
        }
      >
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar