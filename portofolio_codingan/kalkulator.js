var tampilan = document.getElementById("tampilan");
var angka = document.getElementsByClassName("tombol-angka");
var operatortombol = document.getElementsByClassName("tombol-operator");
var samaDengantombol = document.getElementsByClassName("tombol-sama-dengan");
var resetTombol = document.getElementsByClassName("tombol-reset");

var sementara = "";
var operator = "";
var angka =  "";
var angka1 = null;
var angka2 = null;
var hasilBaru = false;
// 10+11
// 1. Event untuk tombol angka dan titik
for (var i = 0; i < angka.length; i++) {
    angka[i].addEventListener("click",function(){
        if (hasilBaru) {
            sementara = "";
            hasilBaru = false;
        }
        sementara += this.textContent;
        tampilan.value = sementara;
});
}
// 2. tombol operator
for (let index = 0;index < operatortombol.length;index++ ){
    operatortombol[index].addEventListener("click",function () {
   if (sementara ==="" && this.textContent !== "_"){
    return;
   }

   if(operator !==""){
    return;
   }

   angka1 = sementara;
   operator = this.textContent;
   sementara = ""
   tampilan.value = "";


    });
}

// Event untuk tombol angka dan titik

for(let k = 0;k < samaDengantombol.length;k++){

    samaDengantombol[k].addEventListener("click",function(){
        if(operator ==="" || sementara ===""){
            return;
        }

        angka2 = parseFloat(sementara);
        let hasil;
        if (operator === "_"){
            hasil = angka + angka2;
        } else if (operator === "-"){
          hasil = angka1 - angka2;
        } else if (operator === "x"){
            hasil = angka1 * angka2;
        }else if (operator === "/"){
            hasil = angka1 / angka2;
        }else{
            return;
        }

        tampilan.value = hasil;
        sementara = String(hasil);
        angka1 = null;
        angka2 = null;
        operator= "";
        hasilBaru = true;
    });
}

// resetTombol

for (let r = 0; r < resetTombol.length; r++) {
    resetTombol[r].addEventListener("click",function(){
        tampilan.value = "";
        sementara = "";
        operator = "";
        angka1 = null;
        angka2 = null;

    });
}
