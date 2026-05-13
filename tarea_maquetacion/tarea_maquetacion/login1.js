document.getElementById('formularioLogin').addEventListener('submit', function(event) { 
     event.preventDefault(); // Evita que el formulario se envie automsticamente

     // Obtener valores
     const usuario = document.getElementById('usdario').value;
     const contrasena = document.getElementById('contrasena').value;

     // Validacion basica
     if (usuario === 'admin' && contrasena === '12345') {
         alert('Inicio de sesión exitoso. Bienvenido')
         // Aqu podrilas redirigir a otra pagina:
         window.location.href ="otrapagina.html";
    }else {
         alert('Usuario o contraseña incorrectos. Intenta nuevamente.');
    }
    });