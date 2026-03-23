import { useState } from "react";

// function Lesson_2() {
// /*     1.Сделать кнопку, которая при клике показывает alert("Привет!"). */
//     return (
//         <div>
//             <button onClick={()=> alert('Привет!')}>Нажать</button>
//         </div>
//     )
// }
// export default Lesson_2;


// 2. Кнопка, которая при двойномклике(onDoubleClick) выводит alert("Привет!").
/* function Lesson_2() {
    return (
        <div>
            <button onDoubleClick={()=> alert('Привет!')}>Кнопка</button>
        </div>
    )
}
export default Lesson_2; */


// 3. Поле ввода, которое при каждом изменении (onChange) пишет введённое значение в
// консоль.
/* function Lesson_2() {
    return (
        <div>
            <input onChange={(e) => console.log(e.target.value)}></input>
        </div>
    )
}
export default Lesson_2; */


// 4. Кнопка, которая при клике меняет свой цвет с помощью e.target.style = "background-color:
// red".
/* function Lesson_2() {
    return (
        <div>
            <button onClick={(e) => e.target.style = "background-color: red"}>Кнопка</button>
        </div>
    )
}
export default Lesson_2; */

// 5. Создайте компонент с input. По изменению значения input отображайте количество
// символов вinput вконсоль используя event.target.value.
/* function Lesson_2() {
    return (
        <div>
            <input onChange={(e) => console.log(e.target.value.length)}></input>
        </div>
    )
}
export default Lesson_2; */


// 6. Поле ввода, которое при нажатии клавиши (onKeyDown) выводит в консоль название
// клавиши (event.key).
/* function Lesson_2() {
    return (
        <div>
            <input onKeyDown={(e) => console.log(e.key)}></input>
        </div>
    )
}
export default Lesson_2;
 */


// 7. Поле ввода, которое при отпускании клавиши (onKeyUp) показывает alert("Клавишу
// отпустил")
/* function Lesson_2() {
    return (
        <div>
            <input onKeyUp={()=>alert("Клавишу отпустил")}></input>
        </div>
    )
}
export default Lesson_2; */


// 8. Реализуйте компонент с кнопкой, которая при каждом нажатии меняет свой цвет в
// соответствии с массивом цветов ['red', 'white', 'blue’]. Используйте рандомный выбор цвета
// из массива при каждомклике.

/* function Lesson_2() {
    return (
        <div>
            <button onClick={(e)=>{
                const arr = ['red', 'white', 'blue'];
                e.target.style.backgroundColor = arr[Math.round(Math.random()*arr.length)];
            }}></button>
        </div>
    )
}
export default Lesson_2; */


// 9. Реализуйте компонент с массивом чисел и кнопкой. При клике на кнопку вычислите и
// выведите суммувсех чисел измассива вконсоль.
/* function Lesson_2() {
    return (
        <div>
            <button onClick={() => {
                const arr = [1, 4, 5, 7, 13, 4, 21];
                console.log(arr.reduce((sum,e)=>sum+=e,0));
            }}>Сумма массива</button>
        </div>
    )
}
export default Lesson_2; */



// 10. Создайте компонент с массивом элементов и кнопкой. При каждом клике на кнопку
// выбирайте случайный элемент измассиваиотображайтееговконсоль.
/* function Lesson_2() {
    return (
        <div>
            <button onClick={() => {
                const arr = [1, 4, 5, 7, 13, 4, 21];
                console.log(arr[Math.round(Math.random() * (arr.length-1))]);
            }}>Случайный элемент</button>
        </div>
    )
}
export default Lesson_2; */


// 11. Квадрат <div>, который при наведении (onMouseEnter) пишет в консоль "Навёл", а при
// уходе (onMouseLeave) — "Ушёл".

/* function Lesson_2() {
    return (
        <div onMouseEnter={()=>console.log("Навёл")} onMouseLeave={()=>console.log("Ушёл")}>
         текст   
        </div>
    )
}
export default Lesson_2; */



// 1.
// Создайте компонент с полем ввода и параграфом. При вводе данных в input отображать
// вводимое значение впараграфтекущей страницы
/* function Lesson_2() {

    const [a, d] = useState("");

    return (
        <div>
            <input onChange={(e) => d(e.target.value)}></input>
            <p>{a}</p>
        </div>
    )
}
export default Lesson_2; */


// 2. Создайте компонент с полем ввода и кнопкой. По клику на кнопку собрать данные из input 
// ипроверить вводимую строку на палиндром. Результатотображать в консоль

/* function Lesson_2() {

    const [a, d] = useState("");

    return (
        <div>
            <input onChange={(e) => d(e.target.value)}></input>
            <button onClick={() => {
                if (a.split('').reverse().join('') == a) {
                    console.log(true);
                }
                else {
                    console.log(false);
                }
            }}>Проверить на палиндром</button>
        </div>
    )
}
export default Lesson_2; */

// 3. Создайте компонент с полем ввода и кнопкой. По клику на кнопку собрать данные из input 
// ипроверить вводимую строку напочту. Результатотображать вконсоль
/* function Lesson_2() {

    const [a, d] = useState("");
    const regex = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-z]+$/;

    return (
        <div>
            <input onChange={(e) => d(e.target.value)}></input>
            <button onClick={() => {
                if (regex.test(a)) console.log(true);
                else console.log(false);
            }}>Проверка на почту</button>
        </div>
    )
}
export default Lesson_2; */



// 4. Создайте компонент с 2 полями ввода и кнопкой. По клику на кнопку собрать данные из
// двух input (2 разных state). Сравнить значения 2 input на равенство. Результат отображать в
// консоль

/* function Lesson_2() {

    const [value1, f1] = useState("");
    const [value2, f2] = useState("");

    return (
        <div>
            <input onChange={(e) => f1(e.target.value)}></input>
            <input onChange={(e) => f2(e.target.value)}></input>
            <button onClick={() => { value1 == value2 ? console.log(true): console.log(false)}}>Проверка на равенство строк</button>
        </div>
    )
}
export default Lesson_2; */


// 5. Создайте компонент с полем ввода имени и кнопкой "Привет". При вводе имени в поле и
// нажатии на кнопку, компонент должен отображать приветственное сообщение с именем,
// введенным пользователем

/* function Lesson_2() {

    const [value1, f1] = useState("");

    return (
        <div>
            <input onChange={(e) => f1(e.target.value)}></input>
            <button onClick={() => alert(`Привет, ${value1}`)}>Привет</button>
        </div>
    )
}
export default Lesson_2; */


// 6. Создайте компонент с кнопкой "Показать/Скрыть текст". При нажатии на кнопку текст
// должен появляться или исчезать


/* function Lesson_2() {

    const [value1, f1] = useState(true);

    return (
        <div>
            {value1 ? <p>Текст</p> : null}
            <button onClick={() => {
                if (value1) f1(false);
                else f1(true);
            }
            }>Показать/Скрыть текст</button>
        </div>
    )
}
export default Lesson_2; */

// 7. Создайте компонент с кнопкой и параграфом для отображения результата счетчика
// (изначально счетчик равен 0). Ваша задача так реализовать функционал, чтобы при клике
// на кнопку автоматически прибавлялась +1 к стейту счетчика

/* function Lesson_2() {

    const [value1, f1] = useState(0);

    return (
        <div>
            <p>{value1}</p>
            <button onClick={() => f1(value1 + 1)}>+1</button>
            <button onClick={() => f1(value1 - 1)}>-1</button>
            <button onClick={() => f1(0)}>Сброс</button>
        </div>
    )
}
export default Lesson_2; */


// 10. Создайте кнопку с названием "Добавить цвет". При клике на эту кнопку цвет шрифта 
// заголовка H1 должен измениться. При следующем клике цвет должен вернуться в 
// первоначальное состояние. Текст кнопки также должен меняться с "Открыто" на "Закрыто" 
// при нажатии на саму кнопку.

/* function Lesson_2() {

    const [value1, f1] = useState(true);

    return (
        <div>
            <h1 style={value1 ? {"color": "red"} : {"color": "blue"}}>{value1 ? "Открыто" : "Закрыто"}</h1>
            <button onClick={() => {
                if (value1) f1(false);
                else f1(true);
            }}>Изменить</button>
        </div>
    )
}
export default Lesson_2; */

// 11. Напишите компонент, включающий в себя выезжающее меню из трех параграфов. По 
// нажатию на кнопку "Открыть" меню должно отображаться.
/* function Lesson_2() {

    const [value1, f1] = useState(true);

    return (
        <div>
            <button onClick={() => {
                if (value1) f1(false);
                else f1(true);
            }
            }>Открыть</button>
            {value1 ? <div><p>1</p><p>2</p><p>3</p></div> : null}
        </div>
    )
}
export default Lesson_2; */


// хуки == функции которые начинаюсь со слова use

/* function Lesson_2() {

    const [value1, f1] = useState(true);
    const [value2, f2] = useState(<h1 style={{ "color": "red" }}>Открыто</h1>);

return (
    <div>
        {value2}
        <button onClick={() => {
            if (value1) {
                f1(false);
                f2(<h1 style={{ "color": " blue" }}>Закрыто</h1>)
            }
            else {
                f1(true);
                f2(<h1 style={{ "color": "red" }}> Открыто </h1>)
            }
        }}>Изменить</button>
    </div>
)
}

export default Lesson_2; 
 */


/* 
function Lesson_2() {

    const [div, f1] = useState(true);
    const [informDiv, f2] = useState(<div></div>);

    return (
        <div>
            <button onClick={(e) => {
                if (div) {
                    f1(false);
                    f2(<div><p>Имя</p><p>Должность</p><p>Описание</p></div>);
                    e.target.textContent = 'Скрыть информацию';
                }
                else {
                    f1(true);
                    f2(<div></div>)
                    e.target.textContent = 'Показать информацию';
                }

            }}>Показать информацию</button>
            {informDiv}
        </div>
    )
}

export default Lesson_2;  */

function Lesson_2() {
    const arr = ['', 'Basic info', 'Pro info', 'Premium info'];
    const [activ, SetActiv] = useState();

    return (
        <div>
            <button onClick={()=>{
                SetActiv(1);
            }}>Basic</button>

            <button onClick={()=>{
                SetActiv(2);
            }}>Pro</button>

            <button onClick={()=>{
                SetActiv(3);
            }}>Premium</button>
            <hr></hr>
            <p>{arr[activ]}</p>
        </div>
    )
}

export default Lesson_2; 
