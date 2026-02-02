import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const studentName: string = "Juan Dela Cruz";
  const course: string = "BSIT – 3A";
  const isEnrolled: boolean = true;

  return (
    <>
    <div>
    <h1>{studentName}</h1>
    <p>{course}</p>
    </div>

    </>
  );
}

export default App
