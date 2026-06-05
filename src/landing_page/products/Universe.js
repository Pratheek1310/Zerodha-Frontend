import React from 'react';

function Universe() {
    return ( 
       <div className='container p-5 '>
            <div className='row text-center'>
                <h1 className='mb-3'>The Zerodha Universe</h1>
                <p className='fs-5'>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/smallcaseLogo.png'></img>
                    <p className='text-small text-muted mt-2'>Thematic investing platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img style={{width:"45%"}} src='media/images/streakLogo.png'></img>
                    <p className='text-small text-muted mt-2'>Algo & strategy platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img style={{width:"59%"}} src='media/images/sensibullLogo.svg'></img>
                    <p className='text-small text-muted mt-3'>Options trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img style={{width:"55%"}} src='media/images/zerodhaFundhouse.png'></img>
                    <p className='text-small text-muted mt-3'>Asset management</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img style={{width:"55%"}} src='media/images/goldenpiLogo.png'></img>
                    <p className='text-small text-muted mt-3'>Bonds trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img style={{width:"42%"}} src='media/images/dittoLogo.png'></img>
                    <p className='text-small text-muted mt-3'>Insurance</p>
                </div>
                <button className='p-2 btn btn-primary fs-5 mb-5 mt-5' style={{ width: "20%", margin: "0 auto" }}>Signup Now</button>
            </div>
        </div>
     );
}

export default Universe;