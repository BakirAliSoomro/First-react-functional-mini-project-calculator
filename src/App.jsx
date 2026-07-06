import style from "./App.module.css"
import Display from "./Display"
import Buttons from "./Buttons";
import { useState } from "react";



function App(){
  const [calcu, setcalcu] = useState("")
  const onClickButton = (buttontext) => {
    if(buttontext === "C"){
      setcalcu("")
    }else if(buttontext === "="){
    try{
      const neval = eval(calcu)
      setcalcu(neval.toString());
    }catch (error){
      console.log(error);
      setcalcu(error)
    }
    }else{
   let adding = calcu + buttontext;
   setcalcu(adding)
    }
    
  }
  return <>
  <div className={style.calculator2}>
  <div className={style.calculator}>
    <Display displayvalue={calcu}></Display>
    <Buttons onClickButton={onClickButton}></Buttons>
  </div>
    </div> 
  </>
}

export default App;