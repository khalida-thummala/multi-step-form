import React, { useReducer } from "react";
import "./MultiStepForm.css";

/* ---------------- INITIAL STATE ---------------- */
const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    username: "",
    password: ""
  },
  isSubmitted: false
};

/* ---------------- REDUCER ---------------- */
function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value
        }
      };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };

    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/* ---------------- COMPONENT ---------------- */
const MultiStepForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { step, formData, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  };

  const step1Valid = formData.name && formData.email;
  const step2Valid = formData.username && formData.password;

  if (isSubmitted) {
    return (
      <div className="form-card">
        <h2 className="success">🎉 Registration Successful</h2>
        <button
          className="primary-btn"
          onClick={() => dispatch({ type: "RESET_FORM" })}
        >
          Register Again
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="progress">Step {step} of 3</div>

      {step === 1 && (
        <>
          <h2>Personal Details</h2>
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <button
            className="primary-btn"
            disabled={!step1Valid}
            onClick={() => dispatch({ type: "NEXT_STEP" })}
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Account Details</h2>
          <input
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="btn-group">
            <button
              className="secondary-btn"
              onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
            >
              Back
            </button>
            <button
              className="primary-btn"
              disabled={!step2Valid}
              onClick={() => dispatch({ type: "NEXT_STEP" })}
            >
              Next
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2>Review & Submit</h2>

          <div className="review">
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Username:</strong> {formData.username}</p>
          </div>

          <div className="btn-group">
            <button
              className="secondary-btn"
              onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
            >
              Back
            </button>
            <button
              className="primary-btn"
              onClick={() => dispatch({ type: "SUBMIT_FORM" })}
            >
              Submit
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default MultiStepForm;
