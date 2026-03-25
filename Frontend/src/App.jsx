import { useState , useEffect} from "react";
import './App.css'

function Contents(){
    const [inp,setinp]=useState('');
    const [items,setitems]=useState([]);

    const getUser=()=>{
        fetch('http://localhost:3000/api/users')
        .then(response => {
            return response.json();
        })
        .then(data=>{console.log(data);
        setitems(data)})
        .catch(error => console.error('There was an error!', error));
    }

    const postUser=()=>{
        fetch('http://localhost:3000/api/users',
            {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({content:inp,checked:false})
            }).then(()=>getUser())
            .catch(error => console.error('There was an error!', error));
    }

    const deleteuser=(id)=>{
        fetch(`http://localhost:3000/api/users/${id}`,
            {
                method:'DELETE'
            }).then(()=>getUser())
            .catch(error => console.error('There was an error!', error));
    }
     
    const updateUser=(id,checked)=>{
        fetch(`http://localhost:3000/api/users/${id}`,
            {
                method:'PATCH',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({checked:!checked})
            }).then(()=>getUser())
            .catch(error => console.error('There was an error!', error));
    }

    useEffect(()=>{
        getUser()
    },[])

    function handleChange(event){
        setinp(event.target.value);
    }
    
    function handleKeydown(e){
        if(e.key=='Enter'){
        if(inp!=''){
        postUser()
        setinp('')
        }}
    }

    function handleclick(){
        if(inp!=''){
        postUser()
        setinp('')
        }
    }

    function handleClick2(id,checked){
        updateUser(id,checked)
    }
    function handleDelete(id){
        deleteuser(id)
        const updatedUser=items.filter(item=>item._id!=id)
        setitems(updatedUser)
    }

    return(
        <div >
            <header className="p-4 text-center fs-1 fw-bolder text-light">To-Do List</header>
            <div className="main-div rounded-4 border shadow-lg ">
                <div className=" m-3 pb-4">
                    <input className="inputfield text-center" placeholder="Enter Event" value={inp} onChange={handleChange} onKeyDown={(e)=>handleKeydown(e)}></input>
                    <button className="add-button justify-content-center shadow-sm text-light" onClick={handleclick}>Add Event</button>
                </div>
                
                {items.map((item)=>(
                    <div key={item._id} className="d-flex justify-content-center m-2">
                        <input className='input-checkbox' type="checkbox" checked={item.checked} onChange={()=>handleClick2(item._id,item.checked)}></input>
                        <label className='content fs-3 p-1 mx-3 pb-2' style={(item.checked)?{textDecoration:'line-through'}:null} onDoubleClick={()=>handleClick2(item._id,item.checked)}>{item.content}</label>
                        <button className="btn btn-danger" onClick={()=>handleDelete(item._id)}><i className="bi bi-trash"></i></button>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default Contents