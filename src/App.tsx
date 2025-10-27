import './App.css'
import Button from './components/Button'
import Container from './components/Container'
import Greet from './components/Greet'
import Heading from './components/Heading'
import Input from './components/Input'
import Oscar from './components/Oscar'
import Person from './components/Person'
import PersonList from './components/PersonList'
import Status from './components/Status'

function App() {

  const nameList = [
    {
      firstName: "Bruce", lastName: "Wayne"
    },
    {
      firstName: "Clark",
      lastName: "Kent"
    },
    {
      firstName: "Princess",
      lastName: "Diana"
    }
  ]

  return (
    <>
      <div>
        
        <Oscar>
          <Heading>
            This is the app component
          </Heading>
        </Oscar>
        {/* Basic Props */}
        {/* <Greet name="Dogo Vicky" messageCount={20} isLoggedIn={false} />
        <Person fullName={{firstName: 'Bruce', lastName: 'Wayne'}} />
        <PersonList names={nameList} /> */}

        {/* Advanced Props */}

        <Status status='success' />

        {/* Event Props */}
        <Button handleClick={(event, id) => {
            console.log(`Button Clicked with id: ${id}`, event);
        }} />
        <Input value='' handleChange={(e) => e.target.value} />

        <Container styles={{border: '1px solid black', padding: '1rem'}} />

      </div>
    </>
  )
}

export default App
