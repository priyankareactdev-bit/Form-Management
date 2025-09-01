import React, { useState } from 'react';

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    address: '',
    city: '',
    password: '',
    email: '',
    mobile: '',
    fathersName: '',
    education: '',
    job: '',
    salaryPackage: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data:', formData);
    // You can send formData to an API here
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="text" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} />
        <input type="text" name="fathersName" placeholder="Father's Name" value={formData.fathersName} onChange={handleChange} />
        <input type="text" name="education" placeholder="Education" value={formData.education} onChange={handleChange} />
        <input type="text" name="job" placeholder="Job" value={formData.job} onChange={handleChange} />
        <input type="text" name="salaryPackage" placeholder="Salary Package" value={formData.salaryPackage} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UserForm;
