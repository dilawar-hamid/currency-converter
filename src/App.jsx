import { useEffect, useState } from "react"
import InputBox from "./components/inputboxes"
import useCurrencyInfo from "./currencydataapihook"
function App()
{
  const [amount , setamount] = useState("8")
  const [from , setfrom] = useState("PKR")
  const [to , setto] = useState("USD")
  const [convertedamount , setconvertedamount] = useState("")
  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)
  
function convert()
{
if (currencyInfo[to])
   {
        setconvertedamount(amount * currencyInfo[to]);
    }
}

function swapCurrency() {
  setfrom(to);
  setto(from);
  setamount(convertedamount);
  setconvertedamount(amount);
}

useEffect(() => {
    convert();
}, [amount, from, to ,currencyInfo]);


  return(
   <>
   <div className="container py-5">
    <div className="row justify-content-center">
      <div className="col-lg-5 col-md-7 rounded-4 p-4 shadow"
     style={{ backgroundColor: "#1e293b", color: "white" }}>
        <div className="text-center ">
          <h2>Currency Converter</h2>
        </div>
        <div className="">
          <InputBox
          label="From"
          amount={amount}
          currencyOptions={options}
          selectedCurrency={from}
          onCurrencyChange={setfrom}
          onAmountChange={setamount}
        />


        <InputBox
          label="To"
          amount={convertedamount}
          currencyOptions={options}
          selectedCurrency={to}
          onCurrencyChange={setto}
          
        />
        </div>

        

            <div className="text-center d-grid mt-4">
              <div className="text-center my-3">
                <button
                  className="btn btn-outline-light rounded-pill px-4"
                  onClick={swapCurrency}
                >
                  ⇄ Swap
                </button>
              </div>

              
      </div>
      </div>
    </div>
   </div>
    
   </>
  )
}
export default App