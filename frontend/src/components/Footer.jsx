import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-relaxed'>
            Cartify is your premium destination for fashion and lifestyle products. We curate the best trends to ensure you always look your best.
          </p>
        </div>

        <div>
          <p className='text-xl font-serif font-medium mb-5 text-primary'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li className='hover:text-black cursor-pointer transition-colors'>Home</li>
            <li className='hover:text-black cursor-pointer transition-colors'>About us</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Delivery</li>
            <li className='hover:text-black cursor-pointer transition-colors'>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-serif font-medium mb-5 text-primary'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li className='hover:text-black cursor-pointer transition-colors'>+1-212-456-7890</li>
            <li className='hover:text-black cursor-pointer transition-colors'>contact@cartify.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2024@ cartify.com - All Right Reserved.</p>
      </div>

    </div>
  )
}

export default Footer
