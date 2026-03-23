import { use, useState } from "react";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

function Lesson_3() {
    // 1. На странице есть кнопка и текст. При каждом нажатии на кнопку число в тексте
    // увеличивается на один. useState — хранит число (количество кликов).
    /*     const [num, f] = useState(1);
    
        return (
            <div>
                <Button onClick={() => f(num + 1)} variant="outlined">Нажать</Button>
                <p>Количество нажатий: {num}</p>
            </div>
        ) */


    // 2. На странице есть кнопка и текст. При нажатии на кнопку текст меняется с «Привет» на
    // «Пока» и обратно. useState — хранит строку («Привет» или «Пока»).
    /*     const [str, f] = useState('Привет');
        return (
            <div>
                <Button onClick={() => str=='Привет'?f('Пока'):f('Привет')} variant="outlined">Нажать</Button>
                <p>{str}</p>
            </div>
        ) */


    // 3. На странице есть поле для ввода текста и абзац. Всё, что вводится в поле, сразу
    // отображается в абзаце. useState — хранит строку с текстом из поля.
    /*     const [str, f] = useState('');
        return(
            <div>
                <TextField onChange={(e)=>f(e.target.value)} id="filled-basic" label="Введите текст" variant="filled" />
                <p>{str}</p>
            </div>
        ) */


    // 4. На странице есть кнопка и абзац с текстом. При нажатии на кнопку текст скрывается, при
    // повторном нажатии снова появляется. useState — хранит логическое значение (true/false).
    /*     const [bool, f] = useState(true);
        return (
            <div>
                <Button onClick={() => bool ? f(false) : f(true)} variant="outlined">Нажать</Button>
                <p style = {{display: `${bool?'none':'block'}`}}>Текст</p>
            </div >
        ) */


    // 5. На странице есть кнопка и абзац. При нажатии на кнопку цвет текста меняется (например,
    // с чёрного на красный). useState — хранит текущий цвет текста.
/*     const [color, f] = useState('black');
    return (
        <div>
            <Button onClick={() => color == 'black' ? f('red') : f('black')} variant="outlined">Нажать</Button>
            <p style={{ color: `${color}` }}>Текст</p>
        </div>
    ) */
}
export default Lesson_3;