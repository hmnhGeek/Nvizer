import React, { useEffect, useState } from "react";
import hero from "../images/hero-signup.svg";
import { useDispatch, useSelector } from "react-redux";
import { oauthLogin, oauthSignup } from "../redux/actions/authActions";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import {
  clearAuthSuccessMsgIfAny,
  clearLoginErrorIfAny,
} from "../redux/features/authSlice";

const SignupPage = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
  } = useForm();

  // a watch variable to constantly monitor and confirm if both password fields are same or not.
  const watchPassword = watch("password");

  /**
   * Logic to be added wherever you want to check logged in state of a user
   */
  const token = useSelector((state) => state.auth.token);
  const authError = useSelector((state) => state.auth.error);
  const authSuccess = useSelector((state) => state.auth.successMsg);
  const isSubmitting = useSelector((state) => state.auth.isLoading);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate("/favourites");
    }
  }, [token]);

  // Check if there is any error related to signup. If yes, show it & clear the message from store.
  useEffect(() => {
    if (authError) toast.error(authError);
    dispatch(clearLoginErrorIfAny());
  }, [authError]);

  useEffect(() => {
    if (authSuccess) {
      // providing a hardcoded id to prevent duplicate toasts
      toast.success(authSuccess, { id: 2 });

      // login the new user as the signup was successful
      dispatch(oauthLogin({ ...getValues() }));
    }
    dispatch(clearAuthSuccessMsgIfAny());
  }, [authSuccess]);

  const signup = (formData) => {
    dispatch(
      oauthSignup({ email: formData.email, password: formData.password })
    );
  };

  return (
    <div className="flex min-h-[calc(100vh-74px)] items-center justify-center px-4 py-8">
      <div className="panel relative flex w-full max-w-md flex-col overflow-hidden md:max-w-4xl md:flex-row">
        <div className="flex min-w-0 flex-1 flex-col justify-center p-6 sm:p-10 md:p-12">
          <span className="mb-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Sign Up</span>
          <span className="mb-8 text-sm text-ink/60">
            Welcome! Please enter an email and password.
          </span>
          <form onSubmit={handleSubmit(signup)} noValidate>
            <div className="py-1">
              <span className="text-sm font-medium">Email</span>
              <input
                type="email"
                id="email"
                className="field mt-1.5"
                placeholder="Enter an email"
                {...register("email", {
                  required: "Email ID is required!",
                  pattern: {
                    value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "Invalid email ID!",
                  },
                })}
              />
              <p className="mt-1 text-sm text-red-600">{errors?.email?.message}</p>
            </div>
            <div className="py-1">
              <span className="text-sm font-medium">Password</span>
              <input
                type="password"
                id="password"
                {...register("password", {
                  required: "Password is required!",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters long!",
                  },
                  maxLength: {
                    value: 128,
                    message: "Password must be less than 128 characters long!",
                  },
                  validate: {
                    hasUpperCase: (value) =>
                      /[A-Z]/.test(value) ||
                      "Password must contain at least one uppercase letter!",
                    hasLowerCase: (value) =>
                      /[a-z]/.test(value) ||
                      "Password must contain at least one lowercase letter!",
                    hasDigit: (value) =>
                      /\d/.test(value) ||
                      "Password must contain at least one digit!",
                    hasSpecialChar: (value) =>
                      /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                      "Password must contain at least one special character!",
                  },
                })}
                placeholder="Enter a password"
                className="field mt-1.5"
              />
              <p className="mt-1 text-sm text-red-600">{errors?.password?.message}</p>
            </div>
            <div className="py-1">
              <span className="text-sm font-medium">Confirm Password</span>
              <input
                type="password"
                id="cpassword"
                placeholder="Confirm password"
                {...register("cpassword", {
                  required: "Confirm password is required!",
                  validate: (value) =>
                    value === watchPassword || "Passwords do not match!",
                })}
                className="field mt-1.5"
              />
              <p className="mt-1 text-sm text-red-600">{errors?.cpassword?.message}</p>
            </div>
            <button
              disabled={isSubmitting}
              className="btn-primary mb-6 mt-4 w-full py-3"
            >
              {!isSubmitting ? "Signup" : "Please wait..."}
            </button>
          </form>
          <div className="text-center text-sm text-ink/60">
            Already have an account? &nbsp;
            <NavLink to={"/login"}>
              <span className="font-semibold text-primary">Login here!</span>
            </NavLink>
          </div>
        </div>
        <div className="relative">
          <img
            src={hero}
            alt=""
            className="hidden h-full w-[400px] object-cover md:block"
          />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
