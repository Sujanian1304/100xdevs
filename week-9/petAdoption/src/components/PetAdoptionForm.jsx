import React from 'react'
import AdopterData from './AdopterData'
import { validation } from '../utils/validation'
import {useState} from 'react'
const initialValue= {
  petName: "",
  petType: "Dog",
  breed:"",
  adopterName: "",
  email: "",
  phone: ""
}
const initialerrors={
  petName: "",
  petType: "",
  breed:"",
  adopterName: "",
  email: "",
  phone: ""
}
const PetAdoptionForm = () => {
  const [values,setValue]=useState(initialValue);
  const [errors,setErrors]=useState(initialerrors);
  const [formdata,setFormdata]=useState([]);
  const [showtable,setShowtable]=useState(false);
  const handleChange=(e)=>{
    const {name,value}=e.target;
   setValue((prev)=>({...prev,[name]:value}));
   setErrors((prev)=>validation(name,value,{...prev}));
  };
  const handleSubmit=()=>{
    if(Object.values(values).some((v)=>!v)){
      alert("please fill out all fields");
      return;
    }
    if(Object.values(errors).some((e)=>e)){
      alert("please fix the erros");
      return;
    }
    setFormdata((prev)=>[...prev,values]);
    setShowtable(!showtable);
    setValue(initialValue);
    setErrors(initialerrors);
  };
  if(showtable){
    return (
      <AdopterData formdata={formdata} handleGoBack={()=>{setShowtable(false)}}></AdopterData>
    )
  }
  return (
    
      <div className="form">
        <div>
           <label>Pet Name</label>
        <input type='text' name='petName' value={values.petName} onChange={handleChange}></input>
        <small>{errors.petName}</small>
        </div>
        <div><label>Pet Type</label>
        <select name='petType' value={values.petType} onChange={handleChange} >
          {['Dog','Cat','Rabbit','Bird'].map((type)=>(
            <option key={type} value={type}>{type}</option>))}
            </select>
        </div>
        <div><label>Breed</label>
        <input type='text' name='breed' value={values.breed} onChange={handleChange}></input>
        <small>{errors.breed}</small>
        </div>
        <div>
          <label>Your Name</label>
        <input type='text' name='adopterName' value={values.adopterName} onChange={handleChange}></input>
        <small>{errors.adopterName}</small>
        </div>
        <div>
          <label>Email</label>
        <input type='email' name='email' value={values.email} onChange={handleChange}></input>
        <small>{errors.email}</small>
        </div>
        <div>
           <label>Phone</label>
        <input type='text'name='phone' value={values.phone} onChange={handleChange} ></input>
        <small>{errors.phone}</small>
        </div>
        <button onClick={handleSubmit} >Submit</button>
       </div>
   
  )
}

export default PetAdoptionForm