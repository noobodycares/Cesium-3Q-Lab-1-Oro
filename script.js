const C = 2.9978*10**8;
            function Kinetic(){
            let v = Number(document.getElementById("V").value);
            let m = Number(document.getElementById("M").value);
            let K = m*C**2/Math.sqrt(1/(1-(v**2/C**2)));
            
            let output = `the RKE is ${K} joules`;
            document.getElementById("result").innerText = output;
            }