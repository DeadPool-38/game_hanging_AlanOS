
let words: string[] = [

    'MONTAÑA',
    'CELULAR',
    'COMPUTADORA',
    'MASCOTA',
    'SUSPENSO',
    'DOMINGO',
    'ENAMORADO',
    'INEVITABLE',
    'INTELIGENTE',
    'COPILOTO',
    'ABOGADA',
    'ANIMAL',
    'VETERINARIO',
    'TORMENTA',
    'MOSTAZA',
    'AERONAVE'

];

export function getRandomWord() {

    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}