import React from 'react';

function RightSection({imageURL,productName,productDescription,learnMore}) {
    return ( 
       <div className='container p-5 '>
            <div className='row p-5'>
                <div className='col-5 mt-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted' style={{lineHeight:"1.8"}}>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={learnMore} style={{textDecoration:"none",color:"#387ed1"}}>Learn More <i className="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
                <div className='col-1'></div>
                <div className='col-6'>
                    <img style={{marginLeft:"40px"}} src={imageURL}></img>
                </div>
            </div>
        </div>
    )
}

export default RightSection;