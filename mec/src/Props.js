import React from 'react'

const props=(props) => {
    console.log(props)
    return (
        <center>
            
            <h1>{count ? "true" : "false"}</h1>
           <button onClick={change} className='btn_Counter'>Dark/White</button>
            
        </center>
    
        </>
    )
}
export default props;