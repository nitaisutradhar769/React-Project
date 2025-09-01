import { useState,useEffect } from 'react'
import './App.css'

/* Light Bulb Project */
/* function App() {
  const [isOn, setIsOn] = useState(false);
  const toggleBulb = () => {
    setIsOn(!isOn);
  };
  useEffect(() => {
    document.body.className = isOn ? "light-mode" : "dark-mode";
  },[isOn]);
  return (
     <div>
      <h1 style={{color:'green'}}>Light Bulb Example</h1>
      <img
        src={
          isOn
            ? "https://www.w3schools.com/js/pic_bulbon.gif"
            : "https://www.w3schools.com/js/pic_bulboff.gif"
        }
        alt="Light Bulb"
        style={{ width: "150px", height: "250px" }}
      />
      <br /><br />
      <button onClick={toggleBulb}>
        {isOn?'Turn OFF':'Turn ON'}
      </button>
    </div>
  );
}
export default App; */



/* function App() {
  const [color,setColor]=useState('')
const colors=['green','red','blue','yellow','violet']

const changeColor=(e)=>{
setColor(e.target.value)
}
  return(
  <>
  <h1>Color Picker</h1>
  <select  onChange={changeColor} value={color}>
    <option value='' disabled hidden>-- Select an option --</option>
    {
      colors.map((color) => {
       return <option value={color}>{color}</option>
      })
    }
  </select>
  <br/>
  <div 
  style={{
    marginTop:'50px',
    width:'200px',
    height:'200px',
    backgroundColor:color,
    transition: 'background-color 0.3s ease'
  }}>
  </div>
  </>
  )
}
export default App */



/* 2)Create a button that displays seven different colors when clicked one by one */
/* function App() {
  const [index,setIndex]=useState(0)
  const colors=["red", "green", "blue", "yellow", "orange", "violet", "pink"]
  const colorChange=()=>setIndex((prev)=>(prev+1)%colors.length)
  return(
    <>
   <div style={{
    height:'250px',
    width:'250px',
    backgroundColor:colors[index],
    marginBottom:'10px'
   }}>
   </div>
   <button onClick={colorChange}>Pick Color</button>
    </>
  )
}
export default App */



/* 3)Take an input field, write something, and submit — then display the data in a popup using useState */
/* function App() {
  const [data,setData]=useState('')
  const [result,setResult]=useState('')
  const dataChange=(e)=>{
  setData(e.target.value)
  }
  const dataShow=(e)=>{
     e.preventDefault()
     alert(data)
     setResult(data)
     setData('')
  }
  return(
    <>
    <h2>Write something in input,will show in popup</h2>
    <form onSubmit={dataShow} >
    <input type="text" placeholder='Type something here' value={data} onChange={dataChange}
    style={{
    outline:'none',
    padding:'5px 5px',
    border:'1px solid grey',
    borderRadius:'5px',
    marginRight:'10px',
    minHeight:'20px',
    minWidth:'250px'
    }}/>
    <button >Submit</button>
    </form>

    <div style={{
    fontWeight:'bold',
    color:'green',
    textShadow:'2px 2px 2px gray',
    marginTop:'15px',
    fontSize:'20px'
    }}>
    {result}</div>
    </>
  )
}
export default App */



/* 4) How do you manage a list of items (e.g., todos) with useState */
/* function App() {
const [data,setData]=useState('')
const [todos,setTodos]=useState([])
  const dataChange=(e)=>{
  setData(e.target.value)
  }
  const handleTodos=(e)=>{
    e.preventDefault()
    setTodos([...todos,data])
    setData('')
  }
  const handleDelete=(index)=>{
  const newtodos=todos.filter((todo,i)=>index!==i)
  setTodos(newtodos)
  }
  useEffect(()=>{
console.log(todos);
  },[todos])
return(
  <>
    <h2>Todo List , Add or delete</h2>
    <form onSubmit={handleTodos} >
    <input type="text" placeholder='Type something here' value={data} onChange={dataChange}
    style={{
    outline:'none',
    padding:'5px 5px',
    border:'1px solid grey',
    borderRadius:'5px',
    marginRight:'10px',
    minHeight:'25px',
    minWidth:'250px'
    }}/>
    <button >Add</button>
    </form>
    <ul style={{listStyle:'none'}}>
      {
        todos.map((todo,index)=>{
         return <li key={index} style={{marginBottom:'10px'}}>
          {todo}
          <button onClick={()=>handleDelete(index)}
          style={{marginLeft:'30px',backgroundColor:'red',padding:'5px 8px',fontSize:'10px'}}>Delete</button>
         </li>
        })
      }
    </ul>
  </>
  )
}
export default App */




/* 5) How do you conditionally render content (like an FAQ) using useState */

/* function App() {
  const faqs = [
    { question: "What is React?", answer: "React is a JavaScript library for building UIs." },
    { question: "What is useState?", answer: "useState is a Hook that lets you manage state in a function component." },
    { question: "What is useEffect?", answer: "useEffect lets you perform side effects in React components." },
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h2>FAQ Accordion</h2>
      {faqs.map((faq, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <h3
            onClick={() => toggleFAQ(index)}
            style={{ cursor: "pointer", fontWeight: "bold", color: "blue" }}
          >
            {faq.question}
          </h3>
          {openIndex === index && (
            <p style={{ marginLeft: "15px", color: "grey",transition:'0.5s all ease-in' }}>{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
export default App; */
