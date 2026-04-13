import About from "../screens/About"
import Contact from "../screens/Contact"
import Home from "../screens/Home"
import {Routes , Route} from 'react-router'
import RestaurentDetails from "../screens/restaurentDetails"

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/resDetail/:id" element={<RestaurentDetails />}/>
      </Routes>
    </div>
  )
}

export default AppRoutes
