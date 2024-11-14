import React from "react";
import "./InputField.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

const InputField = ({ label, type, name, value, onChange, options }) => {
    const [isPasswordVisible, setPasswordVisible] = React.useState(false);

    // Toggle password visibility
    const togglePasswordVisibility = () => {
        setPasswordVisible(!isPasswordVisible);
    };

    return (
        <div className={`input-field ${name === "notes" ? "notes-field" : ""}`}>
            <label>{label}</label>
            <div className="input-with-icon">
                {type === "select" ? (
                    <select name={name} value={value} onChange={onChange} required>
                        {options && options.map((option, index) => (
                            <option key={index} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : name === "notes" ? (
                    <textarea
                        name={name}
                        value={value}
                        onChange={onChange}
                        rows="4" // Adjust the rows as needed for more space
                        placeholder="Enter any additional notes here"
                    />
                ) : (
                    <input
                        type={isPasswordVisible ? "text" : type}
                        name={name}
                        value={value}
                        onChange={onChange}
                        required
                    />
                )}
                {/* Show eye icon only if input type is password */}
                {type === "password" && (
                    <i
                        className={`fa ${isPasswordVisible ? "fa-eye-slash" : "fa-eye"}`}
                        onClick={togglePasswordVisibility}
                        style={{ cursor: "pointer", marginLeft: "10px" }}
                        aria-hidden="true"
                    />
                )}
            </div>
        </div>
    );
};

export default InputField;
