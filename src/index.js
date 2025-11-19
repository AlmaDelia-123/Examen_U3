import '../dist/public/css/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Swal from 'sweetalert2';

const evaluarbtn=document.getElementById('evaluarBtn');
const limpiarbtn=document.getElementById('limpiarBtn');

evaluarbtn.addEventListener('click',()=>{
  const expresionRegularInput = document.getElementById('expresionRegular').value;
  const cadenaInput = document.getElementById('cadena').value;  
  try {
    const regex = new RegExp(expresionRegularInput);
    const resultado = regex.test(cadenaInput);
    
    if(cadenaInput===''){
      Swal.fire({
        icon: 'warning',
        title: 'Campo Vacío',
        text: 'Por favor, ingrese una cadena para evaluar.'
      });
      return;
    }
    Swal.fire({
      icon: 'info',
      title: 'Resultado de la Evaluación',
      text: resultado ? 'La cadena coincide con la expresión regular.' : 'La cadena NO coincide con la expresión regular.'
    });
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error en la Expresión Regular',
      text: 'Por favor, ingrese una expresión regular válida.'
    });
  }
});

limpiarbtn.addEventListener('click',()=>{
  document.getElementById('expresionRegular').value='';
  document.getElementById('cadena').value='';
});
    