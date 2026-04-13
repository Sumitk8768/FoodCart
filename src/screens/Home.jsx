import RestaurantCartContainer from "../components/RestaurantCartContainer"


const Home = () => {
  return (
    <div className="px-25 py-10">
       <h2 className="mb-8 text-2xl capitalize font-semibold">Restaurants with online food delivery in Bangalore</h2>
       <RestaurantCartContainer />
    </div>
  )
}

export default Home;
