import './App.css'
import Footer from './Footer'
import Header from './Header'
import Student from './components/Student'

function Home(){
  let students = [
    {
      name:"Ali",
      roleNo: 10,
      city:"Khi",
      country: "Pak"
    },
    {
      name:"Ahmed",
      roleNo: 11,
      city:"Khi",
      country: "Pak"
    },
    {
      name:"Zohaib",
      roleNo: 12,
      city:"Khi",
      country: "Pak"
    },
    {
      name:"Arif",
      roleNo: 13,
      city:"Khi",
      country: "Pak"
    },
    {
      name:"Pervaiz",
      roleNo: 14,
      city:"Khi",
      country: "Pak"
    }
  ]
  return (
    <div className="App">
      <Header />
      <h1>Home Page</h1>
      <div className='studentWrapper'>
        {students.map(function(item,index){
          return(
            <Student 
              name={item.name}
              role={item.roleNo}
              city={item.city}
              country={item.country}
            />
          )
        })}
      </div>
      <Footer/>
    </div>
  )
}

export default Home
