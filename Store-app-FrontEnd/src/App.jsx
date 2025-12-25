
import './App.css'
import Header from './template/Header/Header'
import {BrowserRouter ,Routes,Route} from 'react-router-dom'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import Home from './includes/Home/Home'
import AddProduct from './includes/AddProduct/AddProduct'
import About from './includes/About/About'
import ViewProduct from './includes/ViewProduct/ViewProduct'
import Login from './includes/Login/Login'
import EditProduct from './includes/Edit/EditProduct'
import Sidebar from './template/Sidebar/Sidebar'
function App() {

  return (
    <>
      <BrowserRouter>
 <div >
         <Header></Header>
 </div>
    <div style={{display:'flex',flexDirection:'row'}}>
      <div className='bg-dark text-white border border-success rounded' style={{width:'20%',height:'90vh'}}>
       <Sidebar></Sidebar>
   </div>
      <div className='bg-success p-2 text-dark bg-opacity-10 rounded'style={{width:'80%',height:'90vh'}}>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/add' element={<AddProduct></AddProduct>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/view' element={<ViewProduct></ViewProduct>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/edit/:id' element={<EditProduct></EditProduct>}></Route>
        </Routes>
   </div>
 </div>     
      </BrowserRouter>
    </>
  )
}

export default App
