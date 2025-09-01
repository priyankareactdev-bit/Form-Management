import React,{useState} from 'react'

const FormComponent = () => {
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[phoneNumber,setPhoneNumber]=useState('');
    const handleForm=(e)=>{
 e.preventDefault();
 const userData={
  name,
  email,
  password,
  phoneNumber
 }
 console.log('user data is',userData);
 

    }
  return (
    <div className='form-section'>
      <form onSubmit={handleForm}>
        <div className="form-input">
            <h3>User Name</h3>
            <input type="text" name="" value={name} onChange={(e)=>setName(e.target.value)} />
            <h3>User Email</h3>
            <input type="email" name="" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <h3>User password</h3>
            <input type="password" name="" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <h3>User Phonenumber</h3>
            <input type="number" name="" value={phoneNumber} onChange={(e)=>setPhoneNumber(e.target.value)} />
            <button type="submit">submit</button>

        </div>
      </form>
    </div>
  )
}

export default FormComponent
