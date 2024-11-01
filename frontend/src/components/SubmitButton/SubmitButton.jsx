import React from "react";
import "./SubmitButton.css"
const SubmitButton = ({ label }) => {
    return (
        <button type="submit" className="submit-button">{label}</button>
    );
};

export default SubmitButton;