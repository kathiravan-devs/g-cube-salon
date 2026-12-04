import { useState } from "react";
import { useLocation , useNavigate } from "react-router-dom";




export function PublicLogin() {

    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        userName: "",
        password: "",
        confirmPassword:"",
        remember: true,
    });


    function handleSubmit() {
        console.log("User Name : - " + formData.userName );
        console.log("Password : - " + formData.password );
    }

    const handleChange = (e) => {
        const{name, value} = e.target;
        setFormData({
            ...formData,
            [name] : value
        });
    }    

    return (
        <form action={handleSubmit}>

            <div>
                <label htmlFor="userName">User Name : </label>
                <input type="text"
                    name="userName"
                    value={formData.username}
                    placeholder="Enter your user name"
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="password">Password : </label>
                <input type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Enter your password"
                    onChange={handleChange}
                />
            </div>
            <div>
                <label htmlFor="confirmPassword">Confirm Password : </label>
                <input type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    placeholder="Confirm your password"
                    onChange={handleChange}
                />
            </div>

            <button type="submit">Submit</button>
        </form>
    )

}