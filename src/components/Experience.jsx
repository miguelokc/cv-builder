import { useState } from "react";

function Experience(){
    const [info, setInfo] = useState({
        company: "",
        title: "",
        description:"",
    });

    const [isEditing, setIsEditing] = useState(true);

    function handleChange(e){
        const {name, value} = e.target;
        setInfo({
            ...info,
            [name]: value,
        });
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
            <h2>Experience</h2>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <input 
                        name = "company"
                        placeholder= "Company Name"
                        value = {info.company}
                        onChange = {handleChange}
                    />
                    <input 
                        name = "title"
                        placeholder = "title"
                        value = {info.title}
                        onChange = {handleChange}
                    />
                    <input
                        name = "description"
                        placeholder = "description"
                        value = {info.description}
                        onChange = {handleChange}
                    />
                    <button type = "submit">Submit</button>
                </form>
            ) : (
                <div>
                    <p><strong>Company:</strong> {info.company}</p>
                    <p><strong>Title:</strong> {info.title}</p>
                    <p><strong>Description:</strong> {info.description}</p>

                    <button onClick = {handleEdit}>Edit</button>
                </div>
            )}
        </section>
    );
}

export default Experience;