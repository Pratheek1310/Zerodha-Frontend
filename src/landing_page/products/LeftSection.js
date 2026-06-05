import React from 'react';

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className='container p-5 '>
            <div className='row p-5'>
                <div className='col-6  '>
                    <img style={{marginLeft:"-60px"}} src={imageURL}></img>
                </div>
                <div className='col-1'></div>
                <div className='col-5 mt-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted' style={{lineHeight:"1.8"}}>{productDescription}</p>
                    <div className='mt-4'>
                        <a href={tryDemo} style={{textDecoration:"none",color:"#387ed1"}}>Try demo <i className="fa-solid fa-arrow-right-long"></i></a>
                        <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none",color:"#387ed1"}}>Learn More <i className="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                    <div className='mt-4'>
                        <a href={googlePlay}><img src='media/images/googlePlayBadge.svg'style={{width:"30%"}}></img></a>
                        <a href={appStore} style={{marginLeft:"50px"}}><img src='media/images/appstoreBadge.svg'style={{width:"27%"}}></img></a>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default LeftSection;