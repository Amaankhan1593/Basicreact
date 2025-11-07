import React,  { useState } from 'react'

export default function TextForm(props) {
   const handleUpClick = ()=>{
      console.log('clicked on uppercase' + Text);
      let newText = Text.toUpperCase();
      setText(newText)
   }
 
   const handleLoClick = ()=>{
    console.log('On change');
    let newText = Text.toLowerCase();
      setText(newText)
      props.showAlert("converted to uppercase","success");
}

   const handleOnChange = (event)=>{
    console.log('On change');
    setText(event.target.value)
}

const handleCapital = () =>{
  const arr = Text.split(" ")
  for(var i =0;i<arr.length;i++){
    arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1)
  }
   
  const newtet = arr.join(" ")
  setText(newtet)
}

const handleCopy = () => {
  navigator.clipboard.writeText(Text);
}

const reverseText = () => {
  let newText = Text.split('').reverse().join('');
  setText(newText);
}

    const [Text, setText] = useState('enter text here');
    //setText("new text") to change the text 
  return (
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.heading}</h1>
   <div className="mb-3">
  <textarea className="form-control" value={Text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'#042743':'white', color : props.mode==='dark'?'white':'black'}}id="MyBox" rows="8"></textarea>
</div>
  <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uppercase</button>
  <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to lowercase</button>
  <button className="btn btn-primary mx-1" onClick={handleCapital}>Convert capital</button>
  <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy</button>
  <button className="btn btn-primary mx-1" onClick={reverseText}>reverseText</button>
</div>
 <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}}>
    <h1>Your text Summary</h1>
    <p>{Text.split(" ").length}words and {Text.length} characters</p>
    <p>{0.008 * Text.split(" ").length}Minutes Read</p>
     <h2>Preview</h2>
     <p>{Text}</p>
 </div>
  </>
  )
}
