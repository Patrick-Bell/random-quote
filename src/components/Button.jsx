const Button = ({ generateQuote, loading }) => {

    return (

        <>
            <button 
            onClick={() => generateQuote()}
            disabled={loading}
            className={`mt-5 text-sm text-white rounded p-2 text-center flex items-center mx-auto 
            ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black cursor-pointer'}`}>Give me advice</button>
        </>
    )
}

export default Button