import axios from "axios";
import { cloneElement, useCallback, useEffect, useMemo, useRef, useState } from "react"

function Lesson5() {

    //     1. Создайте компонент, который предоставляет две кнопки: "Показать" и "Скрыть".При
    // нажатиина"Показать"отображаетсятекст, апринажатиина"Скрыть"текстскрывается.

    /*     const [a, fa] = useState('block');
        return (
            <div>
                <button onClick={()=>fa("block")}>Показать</button>
                <button onClick={()=>fa("none")}>Скрыть</button>
                {<p style={{ display: a }}>текст</p >}
            </div>
        ) */

    // 2. Создайтекомпонентвыборацвета, которыйвключает4шт. – button(вкачествеtextContent:
    //     red, green, blue, yellow), 1шт. – h1 и позволяетпользователювыбиратьцвет.Покликуна
    // соответствующуюкнопкуцветзаголовкадолженменяться.

    /*  const[a, fa] = useState('block');
        return (
            <div>
                <h1 style={{ color: a }}>Заголовок</h1><br/>
                <button onClick={() => fa("red")}>red</button> <br/><br/>
                <button onClick={() => fa("green")}>green</button> <br/><br/>
                <button onClick={() => fa("blue")}>blue</button> <br/><br/>
                <button onClick={() => fa("yellow")}>yellow</button>
            </div>
        ) */

    // 3. Создайтекомпонентпокликунакнопкупроверитьзначениевведенногополядляввода
    // регулярнымвыражениемнапочту. Вconsole.log отобразить true есливведеннаястрока
    // удовлетворяетрегулярномувыражениюиfalse впротивномслучае.

    /*     const regex = /^[a-zA-Z0-9\!\#\.\-]+@[a-z]+\.[a-z]+$/;
        const [res, fRez] = useState();
        return (
            <div>
                <input onChange={(e) => fRez(e.target.value)}></input>
                <button onClick={() => console.log(regex.test(res))}>Проверить</button>
            </div>
        ) */

    //     4. Отобразитесписокэлементовмассива, кнопкуиполедляввода. Покликунакнопкубрать
    // значениеинпутаидобавлятьвконецспискамассива.

    /*     const [arr, fArr] = useState([]);
        const [a, fa] = useState();
        const arrEarrl = [];
        return (
            <div>
                <p>{arr.map((el) => <p>{el}</p>)}</p>
                <input onChange={(e) => fa(e.target.value)}></input>
                <button onClick={() => {
                }}>Добавить</button>
            </div>
        ) */


    // ***UseEffect ***
    //     1. Создайтекомпонентсчетчика,которыйувеличиваетзначениесчетчикана1каждуюсекунду
    // сиспользованиемuseEffect.

    /*     const [count, fCount] = useState(0);
        useEffect(() => {
            const data = setInterval(() => { fCount(count + 1) }, 1000);
            return () => clearInterval(data);
        }
        )
        return (
            <>
            <p>{count}</p>
            </>
        ) */



    // 2. Создайте компонент, которыйвыполняет запрос кAPI https://api.ipify.org/?format=json и
    // отображаетполученныеданныевзаголовок.
    /*     const [ip, fIp] = useState();
        async function getDada() {
            const response = await axios.get('https://api.ipify.org/?format=json');
            fIp(response.data.ip);
        }
        useEffect(() => {
            getDada();
        })
        return (
            <>
                <p>{ip}</p>
            </>
        ) */

    // 3. Создайтекомпонент,которыйотображаеттекущеевремяиобновляетегокаждуюсекунду.

    /*     const [time, fTime] = useState();
        useEffect(() => {
            const data = setInterval(() => { fTime(Date()) }, 1000);
            return () => clearInterval(data);
        }
        )
        return (
            <>
                <p>{time}</p>
            </>
        ) */





    // *** UseRef ***
    // 1.Создайте компонент, который по клику на кнопку меняет цвет текстана красный
    /* const data = useRef();

    return (
        <div>
            <p ref={data}>1</p>
            <button onClick={() =>
                data.current.style.color = 'red'
            }>click</button>
        </div >
    ) */


    // 2. Создайтекомпонент, который по клику на кнопку рандомно уh1меняет цветтекста
    /* const data = useRef();

    return (
        <div>
            <h1 ref={data}>Заголовок</h1>
            <button onClick={() =>
                data.current.style.color = '#' + Math.round(Math.random()*1000)
            }>click</button>
        </div >
    ) */


    //         3. Создайте компонент, который при каждом клике на кнопку увеличивает размер шрифта
    // текста в элементе на странице.
    /*     const data = useRef();
        return (
            <>
                <p style={{ fontSize: '22px' }} ref={data}>Текст</p>
                <button onClick={() => {
                    data.current.style.fontSize = parseInt(data.current.style.fontSize) + 2 + 'px';
                    console.log(parseInt(data.current.style.fontSize));
                }
                }>Увеличить шрифт</button >
            </>
        ) */


    //     4. Создайте компонент, который при фокусе на текстовом поле добавляет background
    // (onFocus, onBlur)
    /*     const data = useRef();
        return (
            <>
                <textarea style={{ background: 'blue' }} ref={data} onFocus={() => data.current.style.background = 'red'}
                    onBlur={() => data.current.style.background = 'blue'}>Текст</textarea>
            </>
        ) */


    //     5. Реализуйте компонент, который отслеживает количество кликов на кнопку с помощью
    // useRef и выводит это число вконсоль прикаждом клике.
    /*     const data = useRef(0);
        return (
            <>
                <button
                    onClick={() => console.log(data.current = +data.current + 1)
                    }
                >click</button >
            </>
        ) */


    //     6. Разработайте компонент для реализации "подсказок" (tooltips). При наведении на элемент
    // интерфейса (например, кнопку), компонент отображает подсказку с текстом. (onMouseEnter
    // срабатывает, когда курсор мыши входит в область элемента. onMouseLeave срабатывает,
    // когда курсор мышипокидает область элемента.)
    /*     const data = useRef();
        return (
            <>
                <button
                    onMouseEnter={() => data.current.style.display = 'block'}
                    onMouseLeave={() => data.current.style.display = 'none'}
                >click</button >
                <div ref={data} style={{ display: 'none' }}>подсказка</div>
            </>
        ) */

    //             1.
    // Создайте компонент React, который отображает сумму двух чисел. Используй хук useState
    // для хранения значений чисел и хук useMemo для кэширования результата суммы. При
    // изменении значений чисел, сумма должна пересчитываться только тогда, когда
    // необходимо.


    /*     const [a, fa] = useState('');
        const [b, fb] = useState('');
    
        const res = useMemo(() => {
            return +a + +b;
        }, [a, b])
    
        return (
            <div>
                <input onChange={(e) => (fa(e.target.value))}></input>
                <input onChange={(e) => (fb(e.target.value))}></input>
                <p>{res}</p>
            </div>
        ) */

    //     2. Разработайте компонент, который выполняет факториал числа при вводе значения в
    // текстовое поле. Используйте useMemo, чтобы кэшировать результаты вычислений для
    // разных введенных значений иотображать ихбезповторных вычислений.



    /*     const [res, fRes] = useState(0);
    
        function factorial(a) {
            if (a == 0) return 1;
            return factorial(a - 1) * a;
        }
    
        const factorialRes = useMemo(() => {
            console.log(res);
            
            return factorial(res);
        }, [res])
    
        return (
            <>
                <input onChange={(e) => fRes(e.target.value)}></input>
                <p>{factorialRes}</p>
            </>
        ) */



    //     3. Создайте компонент для отображения списка чисел от 1 до N, где N- число, введенное
    // пользователем с клавиатуры. Используйте useMemo, чтобы вычислить сумму списка чисел
    // только при изменении N.

    /*     const [n, fn] = useState(0);
        const sum = useMemo(() => {
            let res = 0;
            for (let i = 1; i <= n; i++) res += +i;
            return res;
        }, [n])
        return (
            <>
                <input onChange={(e) => fn(e.target.value)}></input>
                <p>{sum}</p>
            </>
        ) */

    // 4. Напишитепрограмму, которая принимает строку от пользователя и выводит ее в обратном
    // порядке.Используй хук useState для хранения строки и хук useMemo для кэширования
    // результата.

    /*     const [str, fStr] = useState('');
        const res = useMemo(() => {
            return str.split('').reverse().join('');
        }, [str])
        return (
            <>
                <input onChange={(e) => fStr(e.target.value)}></input>
                <p>{res}</p>
            </>
        ) */


    //     5. Реализуйте компонент, который отображает IP-адрес пользователя. IP-адрес должен быть
    // получен с использованием useMemo при монтировании компонента и кэширован для
    // избегания повторных запросов к API при обновлении других частей компонента. 
    // https://api.ipify.org/?format=json

    /*     const [ipRes, fIp] = useState({});
        async function response() {
            const res = await fetch('https://api.ipify.org/?format=json');
            const data = await res.json();
            fIp(data);
        }
    
        useMemo(() => {
            response();
        })
    
        return (
            <>
                <p>{ipRes.ip}</p>
            </>
        ) */

    //         1.
    // Создайте компонент с кнопкой "Увеличить счетчик". При каждом клике на кнопку счетчик
    // должен увеличиваться на 1. Используйте useCallback, чтобы оптимизировать обработчик
    // клика на кнопке.

    /*     const [a, fa] = useState(0);
        const clickBtn = useCallback(function () {
            return fa(+a+1);
        })
    
        return (
            <>
                <p>{a}</p>
                <button onClick={clickBtn}>Увеличить счётчик</button>
            </>
        ) */


    //     2. Создайте компонент, который отображает список элементов с кнопками "Удалить".При
    // нажатии на кнопку элемент должен быть удален из списка.Используйте useCallback, чтобы
    // оптимизировать функцию удаления элемента.

    /*     const [a, fa] = useState([1, 2, 3, 4, 5]);
        const delEl = useCallback((el) => {
            return fa(a.filter((num) => num !== el))
        },[a])
    
        return (
            <>
                <div>
                    {a.map((el, index) => <p>{el}<button onClick={()=>delEl(el)}>Удалить</button></p>)}
                </div>
            </>
        ) */

    // 3. Создайте компонент, который имеет кнопку "Изменить статус". При каждом клике на
    // кнопку статус компонента должен меняться между "Активный" и "Неактивный".
    // Используйте useCallback, чтобы оптимизировать функцию изменения статуса.

    /*     const data = useRef();
        const setStatys = useCallback(() => {
            if(data.current.textContent == "Активный") data.current.textContent = "Неактивный"
            else data.current.textContent = "Активный";
        })
        return (
            <>
                <p ref={data}>Активный</p>
                <button onClick={setStatys}>Изменить статус</button>
            </>
        ) */

    //         4. Создайте компонент, который предоставляет пользователю выбор цвета из списка. При
    // выборе цвета, компонент должен отображать выбранный цвет на странице. Используйте
    // useCallback, чтобы оптимизировать функцию выбора цвета.


    /*     const arrColor = ['red', 'blue', 'green'];
        const [color, setColor] = useState();
        const colorBack = useCallback((el) => {
            setColor(el);
        })
        return (
            <div style={{ background: color }}>
                <ol>
                    {arrColor.map((el) => <li onClick={() => colorBack(el)}>{el}</li>)}
                </ol>
    
            </div>
        ) */


    // 5. Создайте компонент, который позволяет пользователю добавлять и удалять элементы из
    // списка. Используйте useCallback, чтобы оптимизировать функции добавления и удаления
    // элементов

    /*     const text = useRef();
        const [arr, fArr] = useState([]);
        const addEl = useCallback((text) => {
            console.log(text.current.value);
            fArr([...arr, text.current.value]);
        })
        const delEl = useCallback((elDel) => {
            fArr(arr.filter((el, i) => i !== elDel));
        })
        return (
            <>
                <input ref={text}></input>
                <button onClick={() => addEl(text)}>Добавить</button>
                <ol>
                    {arr.map((el, i) => <li>{el} <button onClick={() => delEl(i)}>Удалить</button></li>)}
                </ol >
            </>
        ) */
}

export default Lesson5