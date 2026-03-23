import { useContext } from "react"
import GLOBAL from "../context"

/* function Lesson6() {
    const user = useContext(GLOBAL);
    return <>
        <p>{user.name}</p>
        <p>{user.password}</p>
        <p>{user.tel}</p>
    </>
} */




//     2. Создайте приложение, где пользователь сможет выбирать язык интерфейса (например,
// английский или испанский). Используйте useContext для сохранения текущего выбранного
// языка иперевода текстав выбранный языквкомпонентах.

/* function Lesson6() {
    const [language, fLanguage] = useContext(GLOBAL);
    const dict = { ru: 'Привет', en: 'hello', bl: 'добрый дзень' };
    return <>
        <button onClick={() => fLanguage('ru')}>ru</button>
        <button onClick={() => fLanguage('en')}>en</button>
        <button onClick={() => fLanguage('bl')}>bl</button>
        <p>{dict[language]}</p>
    </>
} */



// 3. Разработайте приложение для отображения текущей погоды. Используйте useContext,
// чтобы хранить информацию о погоде (температура, влажность, скорость ветра и т. д.). В
// компоненте отобразите эту информацию опогоде.

/* function Lesson6(){
    const {temp, vl, veter} = useContext(GLOBAL);
    return<>
    <p>{temp}</p>
    <p>{vl}</p>
    <p>{veter}</p>
    </>
} */


// 4. Разработайте простое приложение для переключения между светлой и темной темами.
// Используйте useContext, чтобы хранить информацию о текущей теме(светлая или темная).
// В компоненте отобразите интерфейс, который позволяет пользователю переключаться
// междутемами.

function Lesson6() {
    const [tema, fTema] = useContext(GLOBAL);
    return <>
        <button onClick={() => fTema({ background: 'blue', color: 'black' })}>Светлая</button>
        <button onClick={() => fTema({ background: 'black', color: 'white' })}>Тёмная</button >
        <div style={tema}> текст</div>
    </>
}


export default Lesson6