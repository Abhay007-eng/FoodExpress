import React from 'react'
import './verify.css'
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { useEffect } from 'react';
const Verify = () => {

    const [searchParams,setSearchParam] = useSearchParams();
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    
    const {url} = useContext(StoreContext);
    const navigate = useNavigate();

    const verifypayment = async () => {
        const response = await axios.post(url+"/api/order/verify",{success,orderId})
        if (response.data.success) {
            navigate("/myorders");
        }
        else{
            navigate("/");
        }
    }

    useEffect(() => {
        verifypayment()
    },[])
    
  return (
    <div className='verify'>
      <div className="spinner">

      </div>
    </div>
  )
}

export default Verify
