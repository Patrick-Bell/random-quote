import { useState } from "react"
import axios from "axios"

const RandomQuote = () => {

    const [quote, setQuote] = useState('')
    const [loading, setLoading] = useState(false)

    const generateQuote = async () => {
        setLoading(true)
        try{
            const response = await axios.get('https://api.adviceslip.com/advice')
            console.log(response.data)
            setQuote(response.data.slip.advice)
            setLoading(false)
        }catch(e){
            console.log(e)
        }
    }

    return (

        <>
        <div className="flex items-center justify-center h-screen">
        <div className="text-black p-8 rounded border-gray-500 bg-gray-200">
            {quote ? (
                <>
                <p className="text-sm">{quote}</p>
                </>
            ): (
                <>
                 <h1 className="font-bold text-4xl">Random Advice Generator</h1>
                 <p className="mt-2 text-sm text-center">Click the button below to generate some advice!</p>
                </>
            )}
           
            <button 
            onClick={() => generateQuote()}
            disabled={loading}
            className={`mt-5 text-sm text-white rounded p-2 text-center flex items-center mx-auto 
            ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black cursor-pointer'}`}>Give me advice</button>
        </div>
        </div>

        
        </>
    )
}

export default RandomQuote