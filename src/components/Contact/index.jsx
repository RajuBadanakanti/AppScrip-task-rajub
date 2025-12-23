import './index.css'
const Contact = () => {
    return(
        <div className="bg-contact">
            <div className='content-conatiner'>
                <section className='subscribe-section'>
                    <h2 className='sec-headers'>BE THE FIRST TO KNOW</h2>
                    <p className='sec-paras'>SignUp for updates from metta muse.</p>
                    <div className='sub-input-container'>
                        <input type="email" className='sub-input' placeholder='Enter your mail'/>
                        <button type='button' className='sub-btn'>SUBSCRIBE</button>
                    </div>
                </section>
                <section className='contact-us-section'>
                    <h2 className="sec-headers">CONTACT US</h2>
                    <p className='sec-paras'>I have less time to implement this section</p>
                </section>
            </div>
           
        </div>
    )
}

export default Contact