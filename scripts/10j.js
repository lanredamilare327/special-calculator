let calculation = localStorage.getItem('calculation') || '';

    displayCalculator();
    
    function updateCalculation (value) {
      calculation += value;
      displayCalculator();
      saveCalculation();
    };

    //optional, for reusing of code
    function saveCalculation () {
      localStorage.setItem('calculation', calculation);
    };

    function displayCalculator () {
const jsMessage = document.querySelector('.js-calculation')
jsMessage.innerHTML = calculation
    };