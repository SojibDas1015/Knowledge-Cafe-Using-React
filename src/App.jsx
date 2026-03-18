import { useState } from 'react'
import './App.css'
import Blogs from './component/Blogs/Blogs'
import Navbar from './component/Navbar/Navbar'

function App() {
  const [bookMark, setBookMark] = useState([])
  const handleBookMark = (blog) => {
    setBookMark([...bookMark, blog]);
  }
  
  const [readTime, setReadTime] = useState(0)
  const handleReadingTime = (blogRead) =>{
    const newReadTime = readTime + blogRead.reading_time;
    setReadTime(newReadTime)
    remainingBookMark(blogRead.id)
  }
  const remainingBookMark = (id) => {
    const remainingBook = bookMark.filter(blog => blog.id !== id);
    setBookMark(remainingBook)
  }
  return (
    <>
      <Navbar></Navbar>
      <div className="container flex gap-5 justify-between w-11/12 mx-auto">
        <div className="left-side-container w-[60%]">
          <Blogs handleBookMark={handleBookMark} handleReadingTime={handleReadingTime}></Blogs>
        </div>
        <div className="right-side-container w-[40%]">
          <div className='py-6 text-2xl text-center border-1 my-6 rounded-2xl bg-gray-300 shadow-xl font-bold'>
            <h1 className=''>Reading Time: {readTime}</h1>
            <h3 className='text-[18px]'>Bookmarked Blogs: {bookMark.length}</h3></div>
          <div className='bg-gray-200 h-[90%] rounded-2xl'>
            <div className='p-6'>
              {
                bookMark.length > 0 ? bookMark.map(blog => <p key={blog.id} className='py-2 px-3 bg-gray-300 rounded-xl mb-5'>{blog.title}</p>) : <p className='text-center'>Click BookMark</p>
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
