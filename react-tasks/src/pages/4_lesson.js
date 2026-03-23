import { useState, useEffect } from "react";
import axios from 'axios';

function Lesson_4() {
    /*     1.Сделай компонент со счётчиком. Каждый раз, когда пользователь нажимает кнопку, значение 
    счётчика должно отобрадаться в console.log внутри useEffeect */

    /*     const [num, fNum] = useState(0);
        useEffect(() => {
            console.log(num);
        })
    
        return (
            <div>
                <button onClick={() => fNum(num + 1)}>+1</button>
                <p>{num}</p>
            </div>
        ) */



    //     2. Сделай компонент, который запускает таймер (setInterval) и каждую секунду увеличивает число на 
    // экране.

    /*     const [num, f1] = useState(0);
        
        useEffect(() => {
            const date = setInterval(()=>{f1(num+1)}, 1000);
            return ()=>clearInterval(date);
        })
        return (
            <div>
                <p>{num}</p>
            </div>
        )
     */


    //     3. При монтировании компонента сделай fetch на какой-нибудь API (например, 
    // https://jsonplaceholder.typicode.com/posts/1) и выведи заголовок поста.

    /*     const [str, fStr] = useState('');
        async function show() {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
            const date = await response.json();
            console.log(date);
            return date.title;
    
        }
        useEffect(() => {
            fStr(show());
        },[])
        return (
            <div>
                <p>{str}</p>
            </div>
        ) */


    // 4. При монтировании сделай fetch на https://jsonplaceholder.typicode.com/users и отобрази список имён пользователей (name).

    /*     const [arrName, fArr] = useState([]);
        async function show() {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const date = await response.json();
            fArr(date);
    
        }
        useEffect(() => {
            show();
        })
        return (
            <div>
                {arrName.map((el) => {
                    return <p>{el.name}</p>
                })}
            </div>
        ) */



    //     5. Сделай компонент, который каждые 10 секунд загружает случайный пост 
    // (https://jsonplaceholder.typicode.com/posts/{случайное число}) и отображает его заголовок.

    /*     const [post, f] = useState('');
        async function getPost() {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${Math.round(Math.random() * 100)}`);
            const date = await response.json();
            f(date.title);
        }
        useEffect(() => {
            const info = setInterval(()=>getPost(),3000);
            return ()=>clearInterval(info);
        })
        return (
            <div>
                <p>{post}</p>
            </div>
        ) */

    //     1. При первичном рендеринге загрузите данные пользователя с https://jsonplaceholder.typicode.com/users/1. 
    // Отобразите информацию о пользователе в виде карточки.Внутри useStateхранится объект пользователя с
    //     сервера.Обработайте возможные ошибки при обращении к серверу.
    let requect = undefined;
    async function request() {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
        console.log(response);
        return response;
    }
    useEffect(() => {
       requect = request()});
       console.log(requect);
       
    return (
        <div>
           
                        <p>rtg</p>
        </div>
    )

}
export default Lesson_4;