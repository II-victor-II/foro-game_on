// --- Lógica del menú de usuario ---

// Elementos del menú para no conectados
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');

// Elementos del menú para usuario
const userMenu = document.getElementById('user-menu');
const logoutBtn = document.getElementById('logout-btn');

// Botón de administrador
const adminPanelBtn = document.getElementById('admin-panel');

// FUNCIONES PARA SIMULAR LA LÓGICA DEL BACKEND
// Estas funciones simulan lo que el backend de PHP hará
function mostrarMenuNoConectado() {
    loginBtn.classList.add('visible');
    loginBtn.classList.remove('oculto');
    registerBtn.classList.add('visible');
    registerBtn.classList.remove('oculto');
    userMenu.classList.add('oculto');
    userMenu.classList.remove('visible');
    logoutBtn.classList.add('oculto');
    logoutBtn.classList.remove('visible');
    adminPanelBtn.classList.add('oculto');
    adminPanelBtn.classList.remove('visible');
}

function mostrarMenuUsuario() {
    loginBtn.classList.add('oculto');
    loginBtn.classList.remove('visible');
    registerBtn.classList.add('oculto');
    registerBtn.classList.remove('visible');
    userMenu.classList.add('visible');
    userMenu.classList.remove('oculto');
    logoutBtn.classList.add('visible');
    logoutBtn.classList.remove('oculto');
    adminPanelBtn.classList.add('oculto');
    adminPanelBtn.classList.remove('visible');
}

function mostrarMenuAdmin() {
    mostrarMenuUsuario(); // Un admin también es un usuario
    adminPanelBtn.classList.add('visible');
    adminPanelBtn.classList.remove('oculto');
}

// ------------------------------------

// PRUEBAS MANUALES
// Quita el comentario de la función que quieras probar.
// Solo puedes probar una a la vez.

// Ejemplo 1: Menú para un usuario no conectado
// mostrarMenuNoConectado(); 

// Ejemplo 2: Menú para un usuario normal
// mostrarMenuUsuario();

// Ejemplo 3: Menú para un administrador
mostrarMenuAdmin();