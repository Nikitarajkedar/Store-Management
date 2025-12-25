import React from 'react'
import {useForm} from 'react-hook-form'
import axios from 'axios'

export default function AddProduct() {
    const {register,reset,handleSubmit,setValue,formState:{errors}}  =useForm();

    function saveData(data){
// axios libary used fro save data
//in post paramiter add url
axios.post('http://localhost:9090/store',data)
     .then((res)=>{
          console.log(res.data)
          alert('Data Save successfully')
          reset()
})
.catch((error)=>console.log(error))
    }

  return (
    <div>
      <div>
        <div>
          <h1>Add Product Here</h1>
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
                <button type='submit'>Submit</button>  
              </div>
           </form>

        </div>
      </div>
    </div>
  )
}
 