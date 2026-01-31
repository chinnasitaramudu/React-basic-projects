import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import "../styles.css";
const Meals = () => {
const[item,setItem]=useState([])
useEffect(()=>{
    axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood").then((res)=>{
        // console.log(res.data.meals);
        setItem(res.data.meals)
    }).catch(err=>{
     console.log(err);
    })
},[])
const itemslist=item.map(({strMeal,strMealThumb,idMeal})=>{
    return(
        <section className="card">
            <img src={strMealThumb} alt={strMeal}/>
            <section className="content">
                <p>{strMeal}</p>
                <p>{idMeal}</p>
            </section>
        </section>
    )
})
  return (
    <div class="items-container">{itemslist}
         
    </div>
  )
}

export default Meals