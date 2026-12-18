import '../App.css'
function Student(props){
    return(
        <>
        <div className="studentCard">
            <h2>This is {props.name}</h2>
            <p>Role No is {props.role}</p>
            <p>City is {props.city}</p>
            <p>Country No is {props.country}</p>
        </div>
        </>
    )
}

export default Student;