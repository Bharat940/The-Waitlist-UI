"use client";

import React, { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [emailError, setEmailError] = useState("");
  const [reasonError, setReasonError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const blockedDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com",
    "protonmail.com",
    "aol.com",
  ];

  const validateEmail = (value: string) => {
    if (!value.trim()) {
      return "Work email is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
      return "Enter a valid business email address.";
    }

    const domain = value.split("@")[1].toLowerCase();

    if (blockedDomains.includes(domain)) {
      return "Business emails only.";
    }

    return "";
  };

  const validateReason = (value: string) => {
    if (!value.trim()) {
      return "Please provide a reason for access.";
    }

    if (value.trim().length < 20) {
      return "Reason must be at least 20 characters long.";
    }

    return "";
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailValidation = validateEmail(email);
    const reasonValidation = validateReason(reason);

    setEmailError(emailValidation);
    setReasonError(reasonValidation);

    if(!emailValidation && !reasonValidation) {
      setSubmitted(true);
    }
  }

  if(submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f3f4f6]">
        <div className="bg-white shadow rounded-xl px-8 py-10 text-center">
          <p className="text-lg font-medium text-gray-800">
            You have been added to the queue.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f3f4f6]">
        <div className="max-w-md w-full p-8 bg-white shadow-md rounded-xl">
            <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">Internal Tools Access</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <input 
                  type="email" 
                  placeholder="Enter your business email"
                  className="border rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-400"
                  value={email}
                  onChange={
                    (e) => {
                      const val = e.target.value;
                      setEmail(val)
                      setEmailError(validateEmail(val));
                    }}
                />
                {emailError && (
                  <p className="text-sm text-red-500 mt-1">
                    {emailError}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <textarea 
                  placeholder="Why do you need access"
                  rows={4}
                  className="border rounded-md px-3 py-2 text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-400"
                  value={reason}
                  onChange={(e) => {
                    const val = e.target.value;
                    setReason(val);
                    setReasonError(validateReason(val));
                  }}
                />

                <div className="flex justify-between text-xs">
                  <span
                    className={
                      reason.length < 20
                        ? "text-red-500"
                        : "text-gray-500"
                    }
                  >
                    {reason.trim().length} / 20 minimum
                  </span>
                </div>

                {reasonError && (
                  <p className="text-sm text-red-500 mt-1">
                    {reasonError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={
                  !!validateEmail(email) || !!validateReason(reason)
                }
                className="mt-2 bg-black text-white cursor-pointer disabled:cursor-not-allowed py-2 rounded-md hover:bg-gray-800 transition disabled:opacity-50"
              >
                Request Access Token
              </button>
            </form>
        </div>
    </div>
  );
}
