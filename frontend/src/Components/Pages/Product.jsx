import React, { useContext } from 'react'
import Footer from '../Footer/Footer'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom';
import Breadcrum from '../Breadcrum/Breadcrum';
import ProductDisplay from '../ProductDisplay/ProductDisplay';
import DiscriptionBox from '../DiscriptionBox/DiscriptionBox';
import RelatedProduct from '../RelatedProducts/RelatedProduct';

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams(); //useParams is used to allow the parameter of current route
  const product = all_product.find((e) => e.id === Number(productId)); //find the id 
  return ( 
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <DiscriptionBox />  
      <RelatedProduct />
    </div>
  )
}

export default Product
