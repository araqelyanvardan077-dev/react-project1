import { useState } from "react";
export const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        country: ""
    });
    const [errors, setErrors] = useState({
        name: true,
        email: true,
        password: true,
        age: true,
        country: true
    })

    const change = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const Submit = (e) => {
        e.preventDefault();
        console.log(`name - ${formData.name}`);
        console.log(`email - ${formData.email}`);
        console.log(`password - ${formData.password}`);
        console.log(`age - ${formData.age}`)
        console.log(`age - ${formData.country}`)
    };

    return (
        <div>
            <h2>Registration Form</h2>
            <form onSubmit={Submit}>
                <div className="input1">
                    <label>Name: </label> <input type="text" name="name" value={formData.name} onChange={change} required
                    />
                </div>
                <span style={{ color: 'black' }}>Username field is required</span>
                <div className="input2">
                    <label>Email: </label>
                    <input type="email" name="email" value={formData.email} onChange={change} required />
                </div>
                <div className="input3">
                    <label>Password: </label>
                    <input type="password" name="password" value={formData.password} onChange={change} required />
                </div>
                <div className="input4">
                    <label>Age:</label>
                    <input type="age" name="age" value={formData.age} onChange={change} required />
                </div>
                <div className="input5">
                    <label>Country:</label>
                    <input type="text" name="country" value={formData.country} onChange={change} required />
                </div>
                <button onClick={Submit} type="submit">Register</button>
            </form>
        </div>
    );
}