function Menu(){
   n=document.getElementById("menu-principal").value;

}
function MenuPrincipal(){

   
}

function Proximo(){
   const a= document.getElementById("inserir-texto").value;


   if(a ==="00"){
      document.getElementById("menu-2").style.display ="none";
      document.getElementById("menu-principal").style.display ="block";
     
   }
if(a ==="0"){
   document.getElementById("menu-2").style.display = "block";
    document.getElementById("menu-principal").style.display = "none";
} 





}
function Proximo1(){
   const a= document.getElementById("inserir-texto2").value;

   
   if(a ==="00"){
      document.getElementById("menu-2").style.display ="none";
      document.getElementById("menu-principal").style.display ="block";
     
   }
if(a ==="1"){
   document.getElementById("menu-2").style.display = "block";
    document.getElementById("menu-principal").style.display = "none";
} 





}

function p1(){
   let b
   b= document.getElementById("inserir-texto2 ").value;

   if(b==0){
      document.getElementById("menu-principal").style.display ="block";
      document.getElementById("menu-2").style.display ="none";
     
   }
}

function Fechar(){
   window.close();
}