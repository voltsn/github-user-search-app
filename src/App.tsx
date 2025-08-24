import Header from './components/header'
import SearchBar from './components/search_bar'
import UserCard from './components/user_card'

function App() {

  return (
    <>
      <Header theme={"DARK"}/>
      <div className="text-3xl font-bold">
        <SearchBar />
        <UserCard />
      </div>
   </>
  )
}

export default App
