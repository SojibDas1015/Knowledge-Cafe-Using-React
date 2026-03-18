import React from 'react';
import { FaBookmark } from "react-icons/fa";
const Blog = ({ blog, handleBookMark, handleReadingTime }) => {
    return (
        <div className='py-4 space-y-2'>
            <h2 className='text-2xl font-bold'>{blog.title}</h2>
            <img className='rounded-xl w-full' src={blog.cover} alt="" />
            <div className="flex justify-between items-center">
                <div className='flex items-center gap-2'>
                    <img className='w-15' src={blog.author_img
                    } alt="" />
                    <div>
                        <h3>{blog.author}</h3>
                        <p>{blog.posted_date}</p>
                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <p>{blog.reading_time} Min Read</p>
                    <button onClick={()=>handleBookMark(blog)} className='cursor-pointer'><FaBookmark size={25} color='red' />
                    </button>
                </div>
            </div>
            <div className='flex items-center gap-3'>
                <p className='font-bold text-xl'>Tag:</p>
                <div className="flex gap-2">
                    {
                        blog.hashtags.map(tag=> <p key={tag} className='px-4 pb-1 bg-gray-200 rounded-xl'>{tag}</p>)
                    }
                </div>
            </div>
            <button onClick={()=>handleReadingTime(blog)} className='px-2 py-1 rounded-xl bg-red-600 font-bold text-white cursor-pointer '>Mark as Read</button>
        </div>
    );
};

export default Blog;