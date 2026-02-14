import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price }) => {

  const { currency } = useContext(ShopContext);

  return (
    <Link onClick={() => scrollTo(0, 0)} className='text-gray-700 cursor-pointer block p-2 hover:shadow-lg transition-shadow duration-300 rounded-lg group' to={`/product/${id}`}>
      <div className=' overflow-hidden rounded-md'>
        <img className='group-hover:scale-110 transition ease-in-out duration-500 w-full object-cover' src={image[0]} alt="" />
      </div>
      <p className='pt-3 pb-1 text-sm font-medium truncate group-hover:text-primary transition-colors'>{name}</p>
      <p className=' text-sm font-serif text-accent-dark'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItem
