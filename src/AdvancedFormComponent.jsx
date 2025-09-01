import React, { useState } from 'react';

const AdvancedFormComponent = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedCity, setSelectedCity] = useState('');
  const [gender, setGender] = useState('');
  const [hobbies, setHobbies] = useState({
    reading: false,
    coding: false,
    gaming: false,
  });

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  };

  const handleGenderChange = (e) => {
    setGender(e.target.value);
  };

  const handleHobbyChange = (e) => {
    const { name, checked } = e.target;
    setHobbies((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      selectedFile,
      selectedCity,
      gender,
      hobbies,
    };
    console.log('Form Data:', formData);
  };

  return (
    <div className="form-section" style={{ padding: '1rem' }}>
      <form onSubmit={handleSubmit}>
        <h3>Upload Profile Picture</h3>
        <input type="file" onChange={handleFileChange} />

        <h3>Select Your City</h3>
        <select value={selectedCity} onChange={handleCityChange}>
          <option value="">--Choose--</option>
          <option value="Bengaluru">Bengaluru</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
        </select>

        <h3>Select Gender</h3>
        <label>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={gender === 'male'}
            onChange={handleGenderChange}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={gender === 'female'}
            onChange={handleGenderChange}
          />
          Female
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="other"
            checked={gender === 'other'}
            onChange={handleGenderChange}
          />
          Other
        </label>

        <h3>Select Hobbies</h3>
        <label>
          <input
            type="checkbox"
            name="reading"
            checked={hobbies.reading}
            onChange={handleHobbyChange}
          />
          Reading
        </label>
        <label>
          <input
            type="checkbox"
            name="coding"
            checked={hobbies.coding}
            onChange={handleHobbyChange}
          />
          Coding
        </label>
        <label>
          <input
            type="checkbox"
            name="gaming"
            checked={hobbies.gaming}
            onChange={handleHobbyChange}
          />
          Gaming
        </label>

        <br /><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdvancedFormComponent;
