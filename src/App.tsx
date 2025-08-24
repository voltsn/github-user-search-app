import { useState } from 'react';
import Header from './components/header'
import SearchBar from './components/search_bar'
import UserCard from './components/user_card'


const currentTheme = localStorage.getItem("github-app-theme") || "dark";

function App() {
  let [theme, setTheme] = useState(currentTheme);

  let onThemeSwitch = () => {
    const newTheme = theme == "dark" ? "light" : "dark";
    localStorage.setItem("github-app-theme",newTheme);
    setTheme(newTheme);
  }


  return (
    <div className={theme}>
      <Header theme={theme} onThemeSwitch={onThemeSwitch} />
      <div className="text-3xl font-bold">
        <SearchBar />
        <UserCard />
      </div>
   </div>
  )
}

export default App
