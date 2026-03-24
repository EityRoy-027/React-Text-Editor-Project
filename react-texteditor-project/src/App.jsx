import { useState } from "react"


function App() {
  
  const [texts,setTexts] = useState('');


  function upperCaseBtn(){
   let upperText= texts.toUpperCase();
   setTexts(upperText);
    
  }


  function lowerCaseBtn(){
  texts.toLowerCase();
  let lowerText= texts.toLowerCase();
   setTexts(lowerText);
   
  }


  function clearBtn() {
    setTexts('');
  }

 return (
    <>
      
    <div className="h-screen flex justify-center items-center">
      
    <div className="w-[570px] h-[620px] rounded-xl bg-pink-100 flex flex-col justify-center items-center gap-8 p-10 border-4 border-pink-400">

   <div className="font-bold text-3xl text-red-700">Mini Text Editor</div>

   
   <div className="w-[450px] h-[40px] bg-pink-300 rounded-xl border-1 border-pink-500">
    <div style={{width: `${texts.length}%`, backgroundColor:"red" , height:"100%" , borderRadius:"8px"}} ></div>
   </div>

   <div className="w-[420px] h-[280px] ">

    <textarea onChange={(e) => setTexts(e.target.value)} className="w-[420px] h-[250px] pl-2 pt-2 rounded-xl  border-1 border-pink-500" name="" placeholder="Type here..." value={texts} id=""></textarea>

   </div>

   <div className="w-full flex gap-4 justify-center items-center">
    <button onClick={upperCaseBtn} className="w-[120px] h-[50px] bg-blue-500 text-white rounded-md">UPPER CASE</button>
    <button onClick={lowerCaseBtn} className="w-[110px] h-[50px] bg-green-500 text-white rounded-md">lower case</button>
    <button onClick={clearBtn} className="w-[100px] h-[50px] bg-red-500 text-white rounded-md">Clear</button>
   </div>

   <div className="text-pink-500 text-xl">Words: {texts.length}</div>
    </div>

    </div>  
          
    </>
  )
}

export default App
