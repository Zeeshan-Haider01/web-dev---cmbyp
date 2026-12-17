import './App.css'
import Footer from './Footer'
import Header from './Header'
import rahim from './images/rahim-iqbal.jpg'
import avanza from './images/avanza-x-dahani.png'
// let avanza = './images/avanza-x-dahani.png'

function About(){
  let data = [
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
    {
      img:avanza,
      heading:'Big Win: Avanza USA to Power DPEG’s Next Phase of Growth',
      date:'12-2-2026',
      description:'Avanza USA has officially secured a strategic digital transformation partnership with Dhanani Private Equity Group, one of the fastest-growing real estate investment firms in Houston. With a $2.5 billion',
    },
  ]
  return (
    <>
      <Header />
      <section className='news'>
        <div className='news-box-wrapper'>
          {data.map(function(item,index){
            return(
              <div key={index} className='news-box'>
                <img src={item.img} />
                <h2>{item.heading}</h2>
                <p>{item.date}</p>
                <p>{item.description}</p>
              </div>
            )}
          )}
        </div>
      </section>

      {/* <section className="growth">
          <div className="growth-content">
              <h2>Our Growth Approach</h2>
              <p>A streamlined approach to creating lasting value</p>
          </div>

          <div className="box-wrapper">
              <div className="box">
                  <div className="circle">
                      <h3>A</h3>
                  </div>
                  <h4>AI</h4>
                  <h4>Automation</h4>
              </div>
              <div className="box">
                  <div className="circle">
                      <h3>A</h3>
                  </div>
                  <h4>Shared</h4>
                  <h4>Services</h4>
              </div>
              <div className="box">
                  <div className="circle">
                      <h3>A</h3>
                  </div>
                  <h4>Horizontal</h4>
                  <h4>Portfolio Synergies</h4>
              </div>
              <div className="box">
                  <div className="circle">
                      <h3>A</h3>
                  </div>
                  <h4>Revenue</h4>
                  <h4>Acceleration</h4>
              </div>
              <div className="box">
                  <div className="circle">
                      <h3>A</h3>
                  </div>
                  <h4>Execution through</h4>
                  <h4>Program Management</h4>
              </div>
              <div className="box">
                  <div box="circle">
                      <h3>A</h3>
                  </div>
                  <h4>Integration &</h4>
                  <h4>Investment Expansion</h4>
              </div>
          </div>
      </section> */}

      {/* <!-- News  Section --> */}
      {/* <section className="news">
          <div className="news-top-content">
              <h2>News & Insights</h2>
              <p>Latest updates, articles, and thought leadership from our team</p>
          </div>
          <div className="news-box-wrapper">
            {data.map(function(item){
              return(
                <div className="news-box">
                  <div>
                      <img src={item.img} alt="avanza dahani collab" />
                  </div>
                  <div className="news-content">
                      <h3>{item.heading}</h3>
                      <p>{item.date}</p>
                      <p>{item.description}</p>
                      <a href="google.com">Read More</a>
                  </div>
              </div>
              )
            })}
          </div>
      </section> */}
      <Footer />
    </>
  )
}

export default About
