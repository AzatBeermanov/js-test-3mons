        function compareNumbers() {
            let a = Number(document.getElementById('num1').value);
            let b = Number(document.getElementById('num2').value);
            let result = document.getElementById('result');

            if (a > b) {
                result.textContent = "<";
            } else if (a < b) {
                result.textContent = ">";
            } else {
                result.textContent = "=";
            }
        }