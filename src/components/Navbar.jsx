import { NavLink } from 'react-router'
import 'remixicon/fonts/remixicon.css'

const Navbar = () => {
  return (
    <div className="flex py-5 px-25 justify-between align-center shadow">
      <div className="">
         <h1 className="text-3xl text-orange-600 font-bold">FoodCart</h1>
      </div>
      <ul className="flex gap-10">
       <NavLink className={({isActive})=> isActive ? "opacity-70" : ""} to="/">Home</NavLink>
       <NavLink className={({isActive})=> isActive ? "opacity-70" : ""} to="/about">About</NavLink>
       <NavLink className={({isActive})=> isActive ? "opacity-70" : ""} to="/contact">Contact</NavLink>
      </ul>
      <div className='flex gap-8 text-2xl'>
        <i className="ri-shopping-cart-2-line"></i>
        <i className="ri-user-fill"></i>
      </div>
    </div>
  )
}

export default Navbar
