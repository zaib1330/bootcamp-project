import React, { useState } from "react";

const CreateCourse = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    imageUrl: "",
    level: "Beginner",
    scholarship: "No",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, description, duration, price, imageUrl } = form;
    if (title && description && duration && price && imageUrl) {
      alert("Course created successfully!");
      console.log("Course Created:", form);

      // Reset form
      setForm({
        title: "",
        description: "",
        duration: "",
        price: "",
        imageUrl: "",
        level: "Beginner",
        scholarship: "No",
      });
    } else {
      alert("Please fill in all required fields.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-[360px] p-6 rounded-lg bg-gray-900 shadow-lg">
        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">
          Create Course
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Enter title here"
            value={form.title}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Write some description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400 resize-none"
            required
          />

          {/* Duration */}
          <input
            type="text"
            name="duration"
            placeholder="Course duration"
            value={form.duration}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Price */}
          <input
            type="text"
            name="price"
            placeholder="Course price"
            value={form.price}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Image URL */}
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Level */}
          <select
            name="level"
            value={form.level}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-yellow-400"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {/* Scholarship */}
          <div className="text-white">
            <label className="block mb-2">Scholarship available</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="scholarship"
                  value="Yes"
                  checked={form.scholarship === "Yes"}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="scholarship"
                  value="No"
                  checked={form.scholarship === "No"}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded transition duration-200"
          >
            Create Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
