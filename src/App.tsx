import './App.css'
// import Button from './components/Button'
import Container from './components/Container'
import Box from './components/context/Box'
import { ThemeContextProvider } from './components/context/ThemeContext'
import { AuthContextProvider } from './components/context/UserContext'
import Greet from './components/Greet'
import Heading from './components/Heading'
import Input from './components/Input'
import Oscar from './components/Oscar'
import Person from './components/Person'
import PersonList from './components/PersonList'
import Counter from './components/reducer/Counter'
import LoggedIn from './components/state/LoggedIn'
// import User from './components/state/User'
import User from './components/context/User'
import Status from './components/Status'
import DomRef from './components/ref/DomRef'
import MutableRef from './components/ref/MutableRef'
import Private from './components/component_prop/Private'
import Profile from './components/component_prop/Profile'
import List from './components/generics/List'
import RandomNumber from './components/restriction/RandomNumber'
import Toast from './components/template_literals/Toast'
import Button from './components/html/Button'
import Text from './components/polymorphic/Text'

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

  const items = ['Batman', 'Superman', 'Wonder Woman']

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
        {/* <Button handleClick={(event, id) => {
            console.log(`Button Clicked with id: ${id}`, event);
        }} /> */}
        <Input value='' handleChange={(e) => e.target.value} />

        <Container styles={{border: '1px solid black', padding: '1rem'}} />

        {/* Hooks: useState hook */}
        <LoggedIn />
        <User />

        {/* useReducer hook */}
        <Counter />

        {/* useContext hook */}
        <ThemeContextProvider>
          <Box />
        </ThemeContextProvider>

        <AuthContextProvider>
          <User />
        </AuthContextProvider>

        {/* useRef */}
        <DomRef /> 
        <MutableRef />

        {/* Component Prop */}
        <Private isLoggedIn={true} component={Profile} />

        {/* Generic Props */}
        <List items={items} onClick={(item) => console.log(item)} />

        {/* Props restriction */}
        <RandomNumber value={10} isPositive /> 

        {/* Template literal types */}
        <Toast position='center' />

        {/* Wrapping html elements */}
        <Button variant='primary' onClick={() => console.log("Clicked")}>
          Primary Button
        </Button>

        {/* Polymorphic components */}
        <Text as='h1' size='lg'>Heading</Text>
        <Text as='p' size='md'>Paragraph</Text>
        <Text as='label' htmlFor="id" size='sm' color='secondary'>Label</Text>

      </div>
    </>
  )
}

export default App
