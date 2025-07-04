import { useState,useEffect } from 'react'
import {useDispatch} from 'react-redux'
import authService from "./Appwrite/auth"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import {login,logout} from "./Store/authSlice"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[loading,setLoading]=useState(true)
  const dispatch=useDispatch()

  useEffect(()=>{
    authService.getCurrentUser().then((userData)=>{
      if(userData)
      {
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    }).finally(()=>setLoading(false))
  },[])

  return !loading?(
    <div>
     <Header/>
    <main>
      <p>outlet</p>
    </main>
    <Footer/>
    </div>
    
  ):null


}

export default App
