import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';
const Blogs = ({handleBookMark, handleReadingTime}) => {
    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        fetch('data.json')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])
    return (
        <div >
            <h1 className='py-2 text-2xl text-center border-1 my-6 rounded-2xl bg-gray-300 shadow-xl font-bold'>Total Blogs : {blogs.length}</h1>
            <div >
                {
                    blogs.map(blog => <Blog key={blog.id} 
                        handleBookMark={handleBookMark}
                        handleReadingTime={handleReadingTime}
                         blog={blog}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;