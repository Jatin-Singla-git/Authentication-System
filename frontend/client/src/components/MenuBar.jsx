import React, { useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from "axios";
import PurpleTick from "../assets/purple_tick.png"; 


const MenuBar = () => {
  const navigate = useNavigate();
  const { userData, backendURL, setUserData, setIsLoggedIn } = useContext(AppContext);
  const [dropDownOpen, setDropDownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropDownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendURL + "/logout");
      if (response.status === 200) {
        setIsLoggedIn(false);
        setUserData(false);
        navigate("/");
      }
    } catch (e) {
      console.error("Logout error:", e);
      const msg = e.response?.data?.message || e.message || "Logout failed";
      toast.error(msg);
    }
  };

  const sendVerifiactionOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendURL + "/send-otp");
      if (response.status === 200) {
        navigate("/email-verify");
        toast.success("otp has been sent successfully");
      } else {
        toast.error("unable to send otp");
      }
    } catch (e) {
      toast.error(e.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <nav className='navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center'>
      <div className='d-flex align-items-center gap-2'>
        <img src={PurpleTick} alt="logo" width={32} height={32} />
        <span className='fw-bold fs-4 text-dark'>Authify</span>
      </div>
      {
        userData ? (
          <div className="position-relative" ref={dropdownRef}>
            <div
              className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center"
              style={{
                width: "40px",
                height: "40px",
                cursor: "pointer",
                userSelect: "none",
              }}
              onClick={() => setDropDownOpen((prev) => !prev)}
            >
              {userData?.name?.[0]?.toUpperCase()}
            </div>
            {dropDownOpen && (
              <div
                className="position-absolute shadow bg-white rounded p-2"
                style={{
                  top: "50px",
                  right: 0,
                  zIndex: 100,
                }}
              >
                {!userData.isAccountVerified && (
                  <div
                    className="dropdown-item py-1 px-2 "
                    style={{ cursor: "pointer" }}
                    onClick={sendVerifiactionOtp}
                  >
                    verify email
                  </div>
                )}
                <div
                  className="dropdown-item py-1 px-2 text-danger"
                  style={{ cursor: "pointer" }}
                  onClick={handleLogout}
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className="btn btn-outline-dark rounded-pill px-3"
            onClick={() => navigate("/login")}
          >
            Login <i className="bi bi-arrow-right ms-2"></i>
          </div>
        )
      }
    </nav>
  );
};

export default MenuBar;
