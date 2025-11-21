import React, { useState } from "react";
import { db } from "../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";

const CustomerForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    dob: "",
    gender: "",
    indigenous: "",
    postCode: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "customers"), formData);
      alert("Saved successfully!");
      setFormData({
        firstName: "",
        surname: "",
        dob: "",
        gender: "",
        indigenous: "",
        postCode: "",
      });
    } catch (err) {
      console.error("Error saving data:", err);
      alert("Error saving data");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-2 p- space-y-4">
      <div>
        <label>First Name</label>
        <input
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          pattern="[A-Za-z\s]+"
          required
          
        />
      </div>

      <div>
        <label>Surname</label>
        <input
          name="surname"
          value={formData.surname}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          pattern="[A-Za-z\s]+"
          required
        />
      </div>

      <div>
        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          max={`${new Date().toISOString().split("T")[0]}`}
          min="1900-01-01"
          required
        />
      </div>

      <div>
        <label>Gender</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label>Do you identify as Indigenous?</label>
        <select
          name="indigenous"
          value={formData.indigenous}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>

      <div>
        <label>Post Code</label>
        <input
          name="postCode"
          value={formData.postCode}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          pattern="[0-9]{3,4,5}"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Save
      </button>
    </form>
  );
};

export default CustomerForm;
