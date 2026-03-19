import { useState } from "react";

const ContactForm = ({ initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialData || {
    first_name: "", 
    last_name: "", 
    country_code: "+91", 
    mobile: "", 
    email: ""
  });
  
  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^\d{10}$/;

    // First Name
    if (!form.first_name.trim()) {
      err.first_name = "First name is required";
    } else if (!nameRegex.test(form.first_name)) {
      err.first_name = "Use letters only (no spaces/numbers)";
    }

    // Last Name
    if (!form.last_name.trim()) {
      err.last_name = "Last name is required";
    } else if (!nameRegex.test(form.last_name)) {
      err.last_name = "Use letters only (no spaces/numbers)";
    }

    // Mobile
    if (!form.mobile.trim()) {
      err.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(form.mobile)) {
      err.mobile = "Enter exactly 10 digits";
    }

    // Email
    if (!form.email.trim()) {
      err.email = "Email address is required";
    } else if (!emailRegex.test(form.email)) {
      err.email = "Enter a valid email (e.g. name@mail.com)";
    }

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err); // This triggers the error display

    if (Object.keys(err).length === 0) {
      onSubmit(form);
    }
  };

  // Helper to keep the JSX clean
  const ErrorMsg = ({ msg }) => (
    msg ? <p className="text-red-500 text-xs mt-1 font-medium animate-pulse">⚠️ {msg}</p> : null
  );

  const inputClass = (field) => `
    w-full p-3 border rounded-xl transition-all outline-none
    ${errors[field] ? "border-red-500 bg-red-50" : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"}
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        {initialData ? "Edit Contact" : "Create Contact"}
      </h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-gray-400 ml-1 uppercase">First Name</label>
          <input 
            placeholder="John" 
            className={inputClass("first_name")}
            value={form.first_name} 
            onChange={e => setForm({...form, first_name: e.target.value})} 
          />
          <ErrorMsg msg={errors.first_name} />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-400 ml-1 uppercase">Last Name</label>
          <input 
            placeholder="Doe" 
            className={inputClass("last_name")}
            value={form.last_name} 
            onChange={e => setForm({...form, last_name: e.target.value})} 
          />
          <ErrorMsg msg={errors.last_name} />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-gray-400 ml-1 uppercase">Mobile Number</label>
        <div className="flex gap-2">
          <select 
            className="p-3 border border-gray-200 rounded-xl bg-gray-50 font-medium"
            value={form.country_code}
            onChange={e => setForm({...form, country_code: e.target.value})}
          >
            <option value="+91">+91</option>
            <option value="+1">+1</option>
            <option value="+44">+44</option>
          </select>
          <input 
            placeholder="9876543210" 
            className={inputClass("mobile")}
            value={form.mobile} 
            onChange={e => setForm({...form, mobile: e.target.value})} 
          />
        </div>
        <ErrorMsg msg={errors.mobile} />
      </div>

      <div>
        <label className="text-xs font-bold text-gray-400 ml-1 uppercase">Email Address</label>
        <input 
          placeholder="john.doe@example.com" 
          className={inputClass("email")}
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
        />
        <ErrorMsg msg={errors.email} />
      </div>

      <div className="flex gap-3 pt-6">
        <button 
          type="submit" 
          className="flex-1 bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 active:scale-95"
        >
          {initialData ? "Update Contact" : "Save Contact"}
        </button>
        <button 
          type="button" 
          onClick={onCancel} 
          className="px-6 py-3.5 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ContactForm;