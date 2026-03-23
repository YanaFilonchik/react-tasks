import './App.css';
import Lesson1 from '../src/pages/1_lessson.js';
import Lesson2 from '../src/pages/2_lesson.js';
import Lesson3 from '../src/pages/3_lesson.js';
import Lesson4 from '../src/pages/4_lesson.js';
import Lesson5 from '../src/pages/5_lesson.js';
import GLOBAL from '../src/context/index.js';
import Lesson6 from './pages/6_lesson.js';
import { useState } from 'react';

function App() {

  // const obj = {name: 'yana', password: '123456', tel: 885465};
  //const [language, fLanguage] = useState('ru');
  //const data = { temp: 25, vl: '70%', veter: '3 м/с' };
  const [tema, fTema] = useState({background: 'blue' , color: 'black'});
  return (
    <GLOBAL.Provider value={[tema, fTema]}>
      <div>
        {/* <Lesson1 /> */}
        {/* <Lesson2 /> */}
        {/* <Lesson3 /> */}
        {/* <Lesson4 /> */}
        {<Lesson5 />}
        {/* {<Lesson6 />} */}
      </div>
    </GLOBAL.Provider>
  );
}

export default App;
