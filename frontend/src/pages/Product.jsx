import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')
  const [activeTab, setActiveTab] = useState('description');

  const fetchProductData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null;
      }
    })

  }

  useEffect(() => {
    fetchProductData();
  }, [productId, products])

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/*----------- Product Data-------------- */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/*---------- Product Images------------- */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item, index) => (
                <img onClick={() => setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>

        {/* -------- Product Info ---------- */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2 font-serif text-primary'>{productData.name}</h1>
          <div className=' flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2 text-gray-500'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium text-accent-dark font-serif'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-600 md:w-4/5 leading-relaxed'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p className='font-medium'>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button onClick={() => setSize(item)} className={`border py-2 px-4 rounded-md transition-all duration-200 ${item === size ? 'border-orange-500 bg-orange-100 text-orange-700' : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'}`} key={index}>{item}</button>
              ))}
            </div>
          </div>
          <button onClick={() => addToCart(productData._id, size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700 hover:bg-gray-800 transition-colors rounded-sm shadow-md'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5 border-gray-200' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* ---------- Description & Review Section ------------- */}
      <div className='mt-20'>
        <div className='flex'>
          <b className={`border px-5 py-3 text-sm cursor-pointer ${activeTab === 'description' ? 'font-bold text-primary border-b-0' : 'font-normal text-gray-500'}`} onClick={() => setActiveTab('description')}>Description</b>
          <p className={`border px-5 py-3 text-sm cursor-pointer ${activeTab === 'reviews' ? 'font-bold text-primary border-b-0' : 'font-normal text-gray-500'}`} onClick={() => setActiveTab('reviews')}>Reviews (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          {activeTab === 'description' ? (
            <>
              <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
              <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
            </>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="border-b pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-medium">John Doe</p>
                  <div className="flex text-accent">
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                  </div>
                </div>
                <p>Great product! The quality is amazing and it fits perfectly.</p>
              </div>
              <div className="border-b pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-medium">Jane Smith</p>
                  <div className="flex text-accent">
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_icon} className="w-3" alt="" />
                    <img src={assets.star_dull_icon} className="w-3" alt="" />
                  </div>
                </div>
                <p>Loved the fabric, very comfortable styling.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --------- display related products ---------- */}

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />

    </div>
  ) : <div className=' opacity-0'></div>
}

export default Product
