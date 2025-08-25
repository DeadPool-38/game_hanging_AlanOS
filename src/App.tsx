import { useEffect, useState } from 'react';
import HangImage from './components/HangImage';
import { letters } from './helpers/letters';
import { getRandomWord } from './helpers/getRandomWord';

import './App.css';



function App() {

  const [word, setWord] = useState(getRandomWord());
  const [hiddenWord, setHiddenWord] = useState('_ '.repeat(word.length));
  const [attempts, setAttempt] = useState(0);
  const [lose, setLose] = useState(false);
  const [won, setWon] = useState(false);

  //Determinar si la persona perdió
  useEffect(() => {
    if (attempts >= 9) {
      setLose(true);
    }
  }, [attempts]); //Hooks

  //Determinar si la persona ganó
  useEffect(() => {
    //console.log(hiddenWord);
    const currentHiddenWord = hiddenWord.split(' ').join('');
    if (currentHiddenWord === word) {
      setWon(true);
    }
  }, [hiddenWord])

  const checkLetter = (letter: string) => {
    if (lose) return;
    if (won) return;


    if (!word.includes(letter)) {
      setAttempt(Math.min(attempts + 1, 9));
      return;
    }

    const hiddenWordArray = hiddenWord.split(' ');


    for (let i = 0; i < word.length; i++) {
      if (word[i] === letter) {
        hiddenWordArray[i] = letter;
      }
    }

    setHiddenWord(hiddenWordArray.join(' '));

  }

  const newGame = () => {
    const newWord = getRandomWord();

    setWord(newWord);
    setHiddenWord('_ '.repeat(newWord.length))

    setAttempt(0);
    setLose(false);
    setWon(false);

  }

  return (
    <div className="App">

      {/* Imágenes */}
      <HangImage imageNumber={attempts} />

      {/* Palabra Oculta */}
      <h3>{hiddenWord}</h3>

      {/* Contador de intentos */}
      <h3>Tienes: {attempts} de 9 intentos</h3>

      {/*Mensaje si perdió*/}

      {
        (lose) &&
        <>
          <h2 style={{ color: 'red' }}>Estas Muert@! : (</h2>
          <h3>
            La palabra oculta era:{' '}
            <span style={{ color: 'darkgreen', fontWeight: 'bold', fontSize: '1.7rem' }}>
              {word}
            </span>
          </h3>
        </>
      }

      {/*Mensaje si Ganó*/}

      {
        (won) &&
        <>
          <h2 style={{ color: 'blue', fontSize: '3rem' }}> FELICIDADES GANASTE!!! ;)</h2>

        </>
      }




      {/* Botones de Letras */}
      {
        letters.map((letter) => (
          <button
            onClick={() => checkLetter(letter)}
            key={letter} >
            {letter}
          </button>
        ))
      }


      <br /><br />
      <button onClick={newGame}>¿Jugar de nuevo?</button>



    </div>
  )

};

export default App;
