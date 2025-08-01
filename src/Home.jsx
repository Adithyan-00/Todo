import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector , useDispatch } from 'react-redux'



function Home() {

    const value = useSelector((e)=>{
        return e.value 
    })

   

    const dispatch = useDispatch()

  return (
    <>
    <div>
      <h1>Helloo</h1>

      <h2>YOUR COUNT IS : {value}</h2>



      <NavLink to='/data' ><button>Datas</button></NavLink>
      <NavLink to='/count'><button>count</button></NavLink>
    </div>

    <div>
        <button onClick={()=> dispatch({type : "ADD"})}>+</button>
    </div>

    </>
    
  )
}

export default Home
