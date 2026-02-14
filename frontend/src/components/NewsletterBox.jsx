import React from 'react'

const NewsletterBox = () => {

  const onSubmitHandler = (event) => {
    event.preventDefault();
  }

  return (
    <div className=' text-center'>
      <p className='text-2xl font-medium text-primary font-serif'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3'>
        Join our community and be the first to know about new arrivals and exclusive offers.
      </p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 rounded-sm overflow-hidden'>
        <input className='w-full sm:flex-1 outline-none bg-inherit' type="email" placeholder='Enter your email' required />
        <button type='submit' className='bg-primary text-white text-xs px-10 py-4 hover:bg-accent transition-colors duration-300'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsletterBox
