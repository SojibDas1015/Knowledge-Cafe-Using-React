import './App.css'
import Blogs from './component/Blogs/Blogs'
import Navbar from './component/Navbar/Navbar'

function App() {
  return (
    <>
      <Navbar></Navbar>
      <div className="container flex gap-5 justify-between w-11/12 mx-auto">
        <div className="left-side-container w-[60%]">
          <Blogs></Blogs>
        </div>
        <div className="right-side-container w-[40%]">
          <h1>Right Side</h1>
        </div>
      </div>
    </>
  )
}

export default App
