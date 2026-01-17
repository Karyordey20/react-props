import { UserProfile } from './userProfile'
import './App.css'
import { User } from './User'
import { Welcome } from './Welcome'
import { UserCard } from './UserCard'
import { CardWrapper } from './Cardwrapper'
import { UserDetails } from './UserDetails'
import { Product } from './product'
import { Button } from './Button'
import { React } from './React'
import { Like } from './Like'
import { Food } from './Food'

function App() {
 
  return(
    <>
    <Counter/>
    <Food/>
    <Like/>
    <React/>
    {/* <Button text='hello'/> */}
    <Product/>
    <UserDetails role= "student" isOnline={true}/>
    <CardWrapper title="good evening fams">
      <h4>call for your bookings</h4>
      <h4>sure bed pluggins</h4>
    </CardWrapper>
    <UserCard name = "Akinola" age ="28" stack="Product Design" experience ="3" id="4"/>
    <Welcome name='Samson Dave' message='Please log in'/>
    <Welcome name='josh Tems'/>
    <Welcome />
    <UserProfile name = "Adegoke Jogn" stack = "Software developer" years = "5" />
    <User name = "Adegbite TEMILOLA" age = "17" stack ="software developer"  experience="4" />
    </>
  )
}

export default App
