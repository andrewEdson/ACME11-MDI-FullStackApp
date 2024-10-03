import React, {useState} from "react";
import InputField from "./InputField";
import SubmitButton from "./SubmitButton";


// defining the UserForm component
const UserForm = () => {
    // using useState to manage the form's state (what the user types)
    const [user, setUser] = useState({
        firstName: '',
        lastName: '',
        username: '',
        role: '',
        password: '',
        dateOfBirth: '',
    });

    const [message, setMessage] = useState(''); // success/failure message

    // this function updates the form's state whenever the user types something
    const handleChange = (e) => {
        const {name, value} = e.target;
        setUser({
            ...user,
            [name]: value, // updates only the field the user id interacting with
        });
    };

    // submits form data to the backend
    const handleSubmit = async (e) => {
        e.preventDefault(); // prevents the page from reloading

        try{
            const response = await fetch ('http://localhost:5000/api/users/register',
            {
                method: 'POST', 
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(user)
            });

            if (response.ok){
                const data = await response.json();
                setMessage('User registered successfully!');
                console.log('User registered:', data);
                window.setTimeout(() =>{
                    window.location.reload(); // refresh after a successful submission. 
                }, 20000); // delays for 20 seconds before refreshing the page 
            }else{
                console.error('Registration failed.');
                setMessage('Registration failed. Please try again.');
            }  
        }catch (error) {
            console.error('Error submitting form:', error);
            setMessage('An error occured. Please try again.');
        }
    };

    // what get's rendered on the screen
    return (
        <div>
                    <form onSubmit={handleSubmit}>
            <InputField
                label="First Name"
                type= "text"
                name="firstName"
                value={user.firstName}
                onChange={handleChange}
            />
            
            <InputField
                label="Last Name"
                type= "text"
                name="lastName"
                value={user.lastName}
                onChange={handleChange}
            />
            
            <InputField
                label="Username"
                type= "text"
                name="username"
                value={user.username}
                onChange={handleChange}
            />
            
            <InputField
                label="Password"
                type= "text"
                name="password"
                value={user.password}
                onChange={handleChange}
            />

            <label>Role</label>
            <select
            name="role"
            value={user.role}
            onChange={handleChange}
            >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="resident">Resident</option>
            </select>

            <div className="input-field">
                <label htmlFor="dateOfBirth">Date of Birth</label>
                <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={user.dateOfBirth}
                    onChange={handleChange}
                />

            </div>

            <SubmitButton label="Create User" />
        </form>
            {message && <p>{message}</p>}
        </div>
    );

};

export default UserForm;