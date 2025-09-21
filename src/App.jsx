import { useState } from 'react'
import Profile from './components/Profile'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const users = [
  {
    "name": "Leanne Graham",
    "role": "Romaguera-Crona",
    "avatarUrl": "https://i.pravatar.cc/150?img=1"
  },
  {
    "name": "Ervin Howell",
    "role": "Deckow-Crist",
    "avatarUrl": "https://i.pravatar.cc/150?img=2"
  },
  {
    "name": "Clementine Bauch",
    "role": "Romaguera-Jacobson",
    "avatarUrl": "https://i.pravatar.cc/150?img=3"
  },
  {
    "name": "Patricia Lebsack",
    "role": "Robel-Corkery",
    "avatarUrl": "https://i.pravatar.cc/150?img=4"
  },
  {
    "name": "Chelsey Dietrich",
    "role": "Keebler LLC",
    "avatarUrl": "https://i.pravatar.cc/150?img=5"
  },
  {
    "name": "Mrs. Dennis Schulist",
    "role": "Considine-Lockman",
    "avatarUrl": "https://i.pravatar.cc/150?img=6"
  },
  {
    "name": "Kurtis Weissnat",
    "role": "Johns Group",
    "avatarUrl": "https://i.pravatar.cc/150?img=7"
  },
  {
    "name": "Nicholas Runolfsdottir V",
    "role": "Abernathy Group",
    "avatarUrl": "https://i.pravatar.cc/150?img=8"
  },
  {
    "name": "Glenna Reichert",
    "role": "Yost and Sons",
    "avatarUrl": "https://i.pravatar.cc/150?img=9"
  },
  {
    "name": "Clementina DuBuque",
    "role": "Hoeger LLC",
    "avatarUrl": "https://i.pravatar.cc/150?img=10"
  }
]

  return (
    <>
    <div style={{
        display: "grid",
        gap: "20px",
        marginTop: "20px",
        justifyItems: "center",
        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
      }}>
    {users.map((user, index) => (
        <Profile
          name={user.name}
          role={user.role}
          avatarUrl={user.avatarUrl}
          key={index}
          style={{
            maxWidth: "300px",
            width: "100%",
            backgroundColor: "#9c9c9cff",
            borderRadius: "16px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transition: "0.3s",
          }}
        />
      ))}
      </div>
      </>
  )

}

export default App
