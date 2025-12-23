import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import "./styles/global.scss";
import Button  from './components/Button/Button';   
import Cards from './Cards';
import Header from './Header';

function App() {

   const[tasks,Usetasks]=useState([
        { id: 1, title: 'Мой проект', description: 'Описание проекта' },
        { id: 2, title: 'Учеба', description: 'Домашние задания' },
        { id:3, title: 'Спорт', description: 'Тренировки' },
        { id:4, title: 'Книга', description: 'Читать' },
        { id:5, title: 'Программирование', description: 'Учиться' },    
    ])


  return (
   <div>
    <Header/>
     <Cards tasks={tasks} />
   <Button/>
   <h1>Hello</h1>
   </div>
  )
}

export default App
