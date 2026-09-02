let randomButton = document.querySelector('.randomBtn');
let applyButton = document.querySelector('.applyBtn');
let colorInput = document.getElementById('colorInput');
let currentColorValue = document.querySelector('.currentColorValue');
let container = document.querySelector('.container');

const changeColor = (color) => {
    container.style.backgroundColor = color;
    currentColorValue.textContent = color;
}

const generateRandomColor = () => {
    const letter = '0123456789ABCDEF';

    let color = '';

    for(let i = 0; i < 6; i++){
        color = color + letter[Math.floor(Math.random() * 16)];
    }

    const randomColor = `#${color}`;
    return randomColor;
}

const handleRandomButtonClick = () => {
    const randomColorGenerated = generateRandomColor();
    changeColor(randomColorGenerated);
}

const handleApplyButtonClick = () => {
    const color = colorInput.value;
    changeColor(color);
}


randomButton.addEventListener('click', handleRandomButtonClick);
applyButton.addEventListener('click', handleApplyButtonClick); 

