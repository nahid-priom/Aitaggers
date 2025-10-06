"use client";

import { useState, useMemo } from "react";

export default function QuoteForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    images: [], // File[]
  });

  const [errors, setErrors] = useState({ images: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);

    const MAX_FILES = 8;
    const MAX_SIZE_MB = 15;

    let error = "";
    if (files.length > MAX_FILES) error = `You can upload up to ${MAX_FILES} images.`;
    else if (files.some((f) => f.size > MAX_SIZE_MB * 1024 * 1024))
      error = `Each file must be under ${MAX_SIZE_MB}MB.`;

    setErrors((prev) => ({ ...prev, images: error }));
    if (error) return;

    setFormData((prev) => ({ ...prev, images: files }));
  };

  const removeImageAt = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const fileLabel = useMemo(() => {
    if (!formData.images.length) return "No file chosen";
    if (formData.images.length === 1) return formData.images[0].name;
    return `${formData.images.length} files selected`;
  }, [formData.images]);

  const imagePreviews = useMemo(
    () =>
      formData.images.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      })),
    [formData.images]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      name: `${formData.firstName || ""} ${formData.lastName || ""}`.trim(),
      phone: formData.phone,
      email: formData.email,
      images: formData.images,
    };

    // Example submit (replace with your API call)
    console.log("Form submitted:", {
      ...payload,
      images: payload.images.map((f) => ({ name: f.name, size: f.size })),
    });

    if (onSuccess) onSuccess();

    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      images: [],
    });
    setErrors({ images: "" });

    const fileInput = document.getElementById("q-images");
    if (fileInput) fileInput.value = "";
  };

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="w-full lg:max-w-lg rounded-2xl z-50 bg-white px-6 py-6 shadow-2xl ring-1 ring-slate-200 backdrop-blur-md"
        aria-labelledby="hero-form-title"
      >
        {/* Top caption like the screenshot */}
        

        <div className="space-y-4">
          {/* First / Last name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="q-first" className="sr-only">
                First Name
              </label>
              <input
                id="q-first"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First Name"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
            <div>
              <label htmlFor="q-last" className="sr-only">
                Last Name
              </label>
              <input
                id="q-last"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Last Name"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="q-email" className="sr-only">
              Email Address
            </label>
            <input
              id="q-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email Address"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="q-phone" className="sr-only">
              Phone Number
            </label>
            <input
              id="q-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Phone Number"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          {/* File row like screenshot: button + filename text */}
         <div className="space-y-2">
            <label
              htmlFor="q-images"
              className="block text-sm font-medium text-slate-700"
            >
              Upload Images (optional)
            </label>

            
            <input
              id="q-images"
              name="images"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-amber-700 hover:file:bg-amber-100"
              aria-describedby="q-images-help"
            />

            <div id="q-images-help" className="text-xs text-center text-slate-500">
              Up to 8 images, max 15MB each.
            </div>

            {errors.images && (
              <div className="text-xs text-red-600">{errors.images}</div>
            )}
          </div>
          {errors.images && (
            <div className="text-xs text-red-600">{errors.images}</div>
          )}

          {/* CTA */}
          <button
            type="submit"
            className="w-full transform rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 font-bold text-slate-900 shadow-md transition hover:from-amber-500 hover:to-amber-600 hover:shadow-amber-500/25 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:ring-offset-2"
          >
           GET YOUR FREE QUOTE
          </button>
        </div>

        {/* (Optional) tiny preview strip if files are added */}
        {imagePreviews.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {imagePreviews.map(({ url }, idx) => (
              <div key={idx} className="relative">
                <img
                  src={url}
                  alt={`upload-${idx}`}
                  className="h-12 w-12 rounded-md object-cover ring-1 ring-slate-200"
                />
                <button
                  type="button"
                  onClick={() => removeImageAt(idx)}
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-slate-700 text-white text-xs"
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
