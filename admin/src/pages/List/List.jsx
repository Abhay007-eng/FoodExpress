import React from 'react'
import './List.css'
import { useState } from 'react'
import axios from "axios"
import { toast } from 'react-toastify'
import { useEffect } from 'react'

const List = ({url}) => {
  const [list,setList] = useState([]);
  const fetchList = async () => {
    const responce = await axios.get(`${url}/api/food/list`);
    // console.log(responce.data)
    if (responce.data.success) {
      setList(responce.data.data)
    } else {
      toast.error("error")
    }
  }

  const removeFood = async(foodId) => {
    const response= await axios.post(`${url}/api/food/remove`,{id:foodId});
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message)
    } else {
      toast.error("Error")
    }
  }
  

  useEffect(() => {
    fetchList();
  })
  return (
    <div className="add list flex-col">
        <p>All Food List</p>
        <div className="list-table">
          <div className="list-table-format title">
            <b>Image</b>
            <b>Name</b>
            <b>category</b>
            <b>price</b>
            <b>Action</b>
          </div>
          {list.map((item,index)=>{
            return(
              <div key={index} className='list-table-format'>
                <img src={`${url}/images/`+item.image} alt="" />
                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>${item.price}</p>
                <p onClick={()=>{removeFood(item._id)}} className='cursor'>X</p>
              </div>
            )
          })}
        </div>
      </div>
  )
}

export default List


