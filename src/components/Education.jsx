import { useState } from "react";

function Education(){
    const [info, setInfo] = useState({
        school: "",
        major:"",
        graduation:"",

    })

    const [isEditing, setIsEditing] = useState(true);

    function handleChange(e){
        const {name, value} = e.target;
        setInfo({
            ...info,
            [name]: value,
        })
    }

    function handleSubmit(e){
        e.preventDefault();
        setIsEditing(false);
    }

    function handleEdit(){
        setIsEditing(true);
    }

    return(
        <section>
            <h2>Education</h2>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <input 
                        name ="school"
                        placeholder="School Name"
                        value = {info.school}
                        onChange = {handleChange}
                    />
                    <input 
                        name = "major"
                        placeholder = "Major" 
                        value = {info.major}
                        onChange = {handleChange}
                    />
                    <input
                        name = "graduation"
                        placeholder = "graduation" 
                        value = {info.graduation}
                        onChange = {handleChange}
                    />

                    <button type = "submit">Submit</button>
                </form>
                ) : (
                    <div>
                        <p><strong>School:</strong> {info.school}</p>
                        <p><strong>Major:</strong> {info.major}</p>
                        <p><strong>Graduation:</strong> {info.graduation}</p>
                        <button onClick={handleEdit}>Edit</button>
                    </div>
                )}

        </section>
    )
}

export default Education;