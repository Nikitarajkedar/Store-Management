import axios from 'axios'
import { Link } from 'react-router-dom'
import React, { useEffect, useState } from 'react'


export default function ViewProduct() {
  
  const [product,setProduct]=useState([])
  function getData(){
    axios.get('http://localhost:9090/store')
       .then((res)=>{
        setProduct(res.data)
        console.log(res.data)
       })
       .catch((error)=>console.log(error))
  }
useEffect(getData,[])
function deleteData(id){
axios.delete(`http://localhost:9090/store/${id}`)
.then(()=>{
  alert('Data Deleted Succesfully')
  getData()
})
.catch((error)=>console.log(error.message))
}


  return (
    <div>
       <div>
         <h1>Product Details</h1>
       </div>
      <div>
         <table className='table table-bordered border-secondary'>
           <thead>
            <tr>
             <th>Id</th>
             <th>Product Name</th>
             <th>Price</th>
             <th>Description</th>
             <th>isAvailable</th>
             <th>Action</th>
             </tr>
           </thead>
            <tbody>
              {
                product.map((pro,index)=>(
                  <tr key={index}>
                    <td>{pro.id}</td>
                    <td>{pro.productName}</td>
                    <td>{pro.price}</td>
                    <td>{pro.description}</td>
                    <td><input type="checkBox" checked={pro.isAvailable}></input></td>
                    <td><button className='btn btn-danger' onClick={()=>deleteData(pro.id)}><i class='bi bi-trash3-fill'></i></button> <Link className='btn btn-success' to={`/edit/${pro.id}`}> <i class="bi bi-pencil-square"></i> </Link></td>
                  </tr>
                ))
              }
            </tbody>
          </table>
      </div>
    </div>
  )
}
