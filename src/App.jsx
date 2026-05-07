import React, { useState } from 'react';

const App = () => {


    const  [height,setHeight] =useState("");
    const [weight,setWeight] =useState("");
    const [result,setResult] = useState("");

    const caluclateBMI = () => {
      if(!height || !weight){
        setResult("Please enter both height and weight");
        return;
      }
      const heightInMeters = height / 100;
      const bmi =( weight / (heightInMeters * heightInMeters)).toFixed(2);
      let category = "";

      if(bmi < 18.5){
        category = "Underweight";
      } else if (bmi >= 18.5 && bmi < 24.9){
        category = "Normal weight";
      } else if (bmi >= 25 && bmi < 29.9){
        category = "Overweight";
      } else {
        category = "Obese";
      }
      
      setResult(`Your BMI is ${bmi} (${category})`);
    };


  return (
    <div>
    <div className="container">
    <h1>BMI Calculator</h1>  
      <label htmlFor="height">Height(cm)</label>
      <input type="number"
       id="height"
      placeholder="Enter your height in cm"
      value={height}
      onChange={(e)=>setHeight(e.target.value)} />

      <label htmlFor="weight">Weight(kg)</label>
      <input type="number" id="weight" placeholder="Enter your weight in kg" value={weight} onChange={(e)=>setWeight(e.target.value)} />

      <button onClick={caluclateBMI}>Calculate BMI</button>
      <div className='result'>{result}</div>
    </div>
    </div>
  )
}

export default App;