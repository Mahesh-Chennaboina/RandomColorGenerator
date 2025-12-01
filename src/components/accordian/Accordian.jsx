import { useState } from "react";
import data from "./data";

export default function Accordion(){
    const [enableMultiSelection,setEnableMultiSelection]=useState(false);
    const [multiple,setMultiple]=useState([]);
    const [selectedId,setSelectedId]=useState(null);
    //console.log(" i  am coming ");
    const handleSelectedId=(id)=>{
       // console.log("I am  cmoing to selected id ",id);
        setSelectedId(id==selectedId?null:id);
    }
    const handleMultiSelectedId=(id)=>{
        //console.log("I am coming to id ",id);
        const indices=[...multiple];
        const selectedIndex=indices.indexOf(id);
        if(selectedIndex===-1){
            indices.push(id);
        }else{
            indices.splice(selectedIndex,1);
        }
        setMultiple(indices);
    }
    return <div>
        <div>
            <button onClick={()=>setEnableMultiSelection(prev=>!prev)}>Enable Multi Selection</button>
        </div>
        <div >
            {data.map((item)=>{
                return  <div style={{backgroundColor:"pink",padding:"10px",margin:"5px",cursor:"pointer"}} key={item.id} onClick={()=>{
                    if(enableMultiSelection){
                       handleMultiSelectedId(item.id);
                    }else{
                        handleSelectedId(item.id);
                    }
                }}>
                    <p>{item.question}</p>
                    {enableMultiSelection && (multiple.indexOf(item.id)!== -1  && <p>{item.answer}</p>)}
                    {!enableMultiSelection && (item.id==selectedId) && <p>{item.answer}</p>}
                </div>
            })}
        </div>
    </div>
   
}