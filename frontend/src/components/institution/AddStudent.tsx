import React, { useState } from "react";
import api from "../../api/axios";

const AddStudent = () => {
  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    aadhaar: "",
    dateOfBirth: "",
    gender: "",
    category: "",
    program: "",
    branch: "",
    year: "",
    semester: "",
    rollNumber: "",
    admissionDate: "",
    fatherName: "",
    motherName: "",
    guardianPhone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    previousEducation: "",
    previousInstitution: "",
    previousPercentage: "",
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => setFormData(initialState);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const instituteId = localStorage.getItem("instituteId");
      if (!instituteId) {
        alert("Institute ID missing! Please log in again.");
        return;
      }

      await api.post(`/institution/${instituteId}/students`, formData);

      alert("Student added successfully!");
      handleReset();
    } catch (error: any) {
      alert(error?.response?.data?.message || "Failed to add student");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Add New Student</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {/* FIRST NAME */}
        <div>
          <label className="block font-medium">First Name</label>
          <input
            name="firstName"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* LAST NAME */}
        <div>
          <label className="block font-medium">Last Name</label>
          <input
            name="lastName"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* EMAIL */}
        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* PHONE */}
        <div>
          <label className="block font-medium">Phone</label>
          <input
            name="phone"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* AADHAAR */}
        <div>
          <label className="block font-medium">Aadhaar</label>
          <input
            name="aadhaar"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* DOB */}
        <div>
          <label className="block font-medium">Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          />
        </div>

        {/* GENDER */}
        <div>
          <label className="block font-medium">Gender</label>
          <select
            name="gender"
            className="border p-2 w-full"
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* CATEGORY */}
        <div>
          <label className="block font-medium">Category</label>
          <input
            name="category"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* PROGRAM */}
        <div>
          <label className="block font-medium">Program</label>
          <input
            name="program"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* BRANCH */}
        <div>
          <label className="block font-medium">Branch</label>
          <input
            name="branch"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* YEAR */}
        <div>
          <label className="block font-medium">Year</label>
          <input
            name="year"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* SEMESTER */}
        <div>
          <label className="block font-medium">Semester</label>
          <input
            name="semester"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* ROLL NUMBER */}
        <div>
          <label className="block font-medium">Roll Number</label>
          <input
            name="rollNumber"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* ADMISSION DATE */}
        <div>
          <label className="block font-medium">Admission Date</label>
          <input
            type="date"
            name="admissionDate"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* FATHER NAME */}
        <div>
          <label className="block font-medium">Father Name</label>
          <input
            name="fatherName"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* MOTHER NAME */}
        <div>
          <label className="block font-medium">Mother Name</label>
          <input
            name="motherName"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* GUARDIAN PHONE */}
        <div>
          <label className="block font-medium">Guardian Phone</label>
          <input
            name="guardianPhone"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* ADDRESS */}
        <div className="col-span-2">
          <label className="block font-medium">Address</label>
          <textarea
            name="address"
            className="border p-2 w-full"
            onChange={handleChange}
          ></textarea>
        </div>

        {/* CITY */}
        <div>
          <label className="block font-medium">City</label>
          <input
            name="city"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* STATE */}
        <div>
          <label className="block font-medium">State</label>
          <input
            name="state"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* PINCODE */}
        <div>
          <label className="block font-medium">Pincode</label>
          <input
            name="pincode"
            className="border p-2 w-full"
            onChange={handleChange}
          />
        </div>

        {/* SUBMIT + RESET */}
        <div className="col-span-2 flex gap-4 mt-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Student
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStudent;
