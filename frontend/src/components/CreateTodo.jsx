import { useState } from "react";

export function CreateTodo() {
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Create Todo</h2>

      <input
        type="text"
        placeholder="Title" onChange={function(e){
          const value =e.target.value;
          setTitle(e.target.value);
        }}
        style={styles.input}
      />

      <input
        type="text"
        placeholder="Description" onChange={function(e){
          const value =e.target.value;
          setDescription(e.target.value);
        }}
        style={styles.input}
      />

      <button style={styles.button} onClick={()=>{
        fetch("http://localhost:3000/todo",{
          method:"POST",
          body: JSON.stringify({
            title:title,
            description:description
          }),
          headers:{
            "content-type":"application/json"
          }          
       } ) .then(async function (res) {
        const json =await res.json();
        alert("Todo added");
       })
      }}>
        Add Todo
      </button>
    </div>
  );
}

const styles = {
  container: {
    width: "300px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    backgroundColor: "#fff"
  },
  heading: {
    marginBottom: "15px"
  },
  input: {
    width: "90%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
  },
  button: {
    width: "95%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
};