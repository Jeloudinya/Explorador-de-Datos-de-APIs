// ===============================
// Selección de elementos del DOM
// ===============================
const btnXHR = document.getElementById('cargar-xhr');
const btnFetch = document.getElementById('cargar-fetch');
const resultado = document.getElementById('resultado');

// =======================================
// Función común para renderizar usuarios
// =======================================
function renderizarUsuarios(usuarios) {
    // Limpiar contenido previo
    resultado.innerHTML = '';

    const ul = document.createElement('ul');

    usuarios.forEach(usuario => {
        const li = document.createElement('li');

        const nombre = document.createElement('h4');
        nombre.textContent = usuario.name;

        const email = document.createElement('p');
        email.textContent = usuario.email;

        li.appendChild(nombre);
        li.appendChild(email);
        ul.appendChild(li);
    });

    resultado.appendChild(ul);
}

// =======================================
// Parte 1: XMLHttpRequest (XHR)
// =======================================
btnXHR.addEventListener('click', () => {
    const xhr = new XMLHttpRequest();

    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    xhr.onload = function () {
        if (this.status === 200) {
            const usuarios = JSON.parse(this.responseText);
            renderizarUsuarios(usuarios);
        } else {
            console.error('Error en la respuesta XHR');
        }
    };

    xhr.onerror = function () {
        console.error('Error de red en XHR');
    };

    xhr.send();
});

// =======================================
// Parte 2: Fetch API (Moderno)
// =======================================
btnFetch.addEventListener('click', () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta Fetch');
            }
            return response.json();
        })
        .then(usuarios => {
            renderizarUsuarios(usuarios);
        })
        .catch(error => {
            console.error('Error con Fetch:', error);
        });
});