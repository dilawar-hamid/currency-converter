    function InputBox({ label, amount, onAmountChange,currencyOptions,selectedCurrency,onCurrencyChange }) {
    return(
        <>
            <div className=" pb-3 pt-3 rounded-4">
                <label>{label}</label>

                <div className="d-flex gap-2">
                    <input
    className="form-control w-75"
    value={amount}
    onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
/>

                <select className="form-select w-25" 
                 key={selectedCurrency}
                 value={selectedCurrency}
                 onChange={(e) => onCurrencyChange(e.target.value)}

                >
                    {currencyOptions.map((currency)=>(
                        <option key={currency} value={currency}>
                            {currency.toUpperCase()}
                        </option>
                    ))}
                    
                </select>
                </div>

            </div>
        </>
    )
    }
    export default InputBox