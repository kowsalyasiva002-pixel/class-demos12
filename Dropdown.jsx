import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function Dropdown({ options, value, setValue, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="dropdown" ref={ref}>
      <div className="dropdownBtn" onClick={() => setOpen(!open)}>
        {value || placeholder}
        <FaChevronDown />
      </div>

      {open && (
        <div className="dropdownMenu">
          {options.map((item, index) => (
            <div
              key={index}
              className={`dropdownItem ${value === item ? "active" : ""}`}
              onClick={() => {
                setValue(item);
                setOpen(false);
              }}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}