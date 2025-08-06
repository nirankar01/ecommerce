import React from 'react'
import './Breadcrum.css'
import arrow_icon from '../asserts/breadcrum_arrow.png'
const Breadcrum = (props) => {
    const { product } = props;
    if(!product)
    {
        return <div className='breabcrum'>Loading......</div>
    }
    return (
        <div className='breabcrum'>
            HOME,<img src={arrow_icon} alt="error" />SHOP <img src={arrow_icon} alt="error" /> {product.category} <img src={arrow_icon} alt="" />{product.name}
        </div>
    )
}

export default Breadcrum
