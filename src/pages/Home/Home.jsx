import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from '../../components/loader/Loader';

export default function Home() {

  const [products, setProducts] = useState([]);
  const [error, setIsError] = useState(null);
  const [isLoader, setIsLoader] = useState(true);


  const getProducts = async ()=>{
    try {
      const response = await axios.get(`${import.meta.env.VITE_BURL}/products`)
      console.log(response);
      setProducts(response.data.products);
      
    } catch (error) {
      setIsError("Server Error ...")
    }
    finally{
      setIsLoader(false);
    }
  }

  useEffect( ()=>{
    getProducts();
  } , [])

  if (isLoader) {
    return <Loader /> 
  }

  if (error) {
    return <>
    <div className="container">
      <h2 className='alert alert-danger'>{error}</h2>  
    </div>
    </>
  }

  return (
    <section className="products py-5">
      <div className="container">
        <div className="row g-4">
          {products.map( (product)=>
            <div className="col-md-3">
              <div className="card product  p-4 rounded-4 d-flex flex-column gap-3">
                <img src={product.images[0]} className='card-card-img-top w-100 rounded-4' alt="" />
                <div className="card-body d-flex flex-column gap-3">
                  <h5 class="card-title">{product.title}</h5>
                  <p className=''>{product.description}</p>
                  <div className="d-flex justify-content-between">
                    <span className='border rounded-4 px-2'>{product.category}</span>
                    <span className=''>{product.price}</span>
                  </div>
                </div>
              </div>
            </div>
          )} 
        </div>
      </div>


    </section>
  )
}
