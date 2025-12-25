import React from 'react'
import {useForm} from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios'

export default function EditProduct() {
    const {register,reset,handleSubmit,setValue,formState:{errors}} =useForm();
let {id} = useParams()
let nevigate=useNavigate()
function getSingleProduct()
{
  axios.get(`http://localhost:9090/store/${id}`)
  .then((res) => {
    for(let prop in res.data){
      setValue(prop,res.data[prop])
      // productname:tv
    }

  })
  .catch((error)=>console.log(error.message))
}
useEffect(getSingleProduct,[])

function saveData(data){
  axios.put(`http://localhost:9090/store/${id}`,data)
  .then((res)=>{
    if(res.status==200){
      alert("Data updated")
      nevigate('/view')
      reset()
    }
  }
  )
  .catch((error)=>console.log(error))
  
}

  return (
    <div>
      <div>
        <div>
          <h1>Update Product Here</h1>
        </div>
        <div>
           <form onSubmit={handleSubmit(saveData)}>
              <div>
                   <label htmlFor="id" className='form-label'>ID:</label>
                   {errors.id && <p className='text-danger'>{errors.id.message}</p>}
                   <input type="number" className='form-control' placeholder='Enter Id ' id='id' {...register("id",{required:"id is required"})}></input>
              </div>
              <div>
                   <label className='form-label' htmlFor="productName" >Product Name:</label>
                   {errors.productName && < p className='text-danger'>{errors.productName.message}</p>}
                   <input type="text" className='form-control' placeholder='Enter Product Name ' id='productName' {...register("productName",{required:"productName is required"})}></input>
              </div>
              <div>
                   <label htmlFor="price" className='form-label' >Price:</label>
                   {errors.price && <p className='text-danger'>{errors.price.message}</p>}
                   <input type="number" className='form-control' placeholder='Enter Price ' id='price' {...register("price",{required:"price is required"})}></input>
              </div><div>
                   <label htmlFor="description" className='form-label' >Description:</label>
                   {errors.description && <p className='text-danger'>{errors.description.message}</p>}
                   <input type="text" className='form-control' placeholder='Enter description ' id='id' {...register("description",{required:"description is required"})}></input>
              </div>
              <div>
                   <label htmlFor="isAvailable" className='form-label' >IsAvailable:</label>
                   <input type="checkbox"id='isAvailable' className='form-check-input' {...register("isAvailable",)}></input>
              </div>
              <div>
                <button type='submit'>Update</button>  
              </div>
           </form>

        </div>
      </div>
    </div>
  )
}
