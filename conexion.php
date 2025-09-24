<?php

$servidor = "localhost";
$nombre_bd = "nombre_de_tu_bd"; // Cambia esto por el nombre que le diste a la base de datos en phpMyAdmin
$usuario_bd = "root"; // El usuario por defecto de MySQL en XAMPP es 'root'
$contrasena_bd = ""; // La contraseña por defecto en XAMPP está vacía

// Crear la conexión
$conn = new mysqli($servidor, $usuario_bd, $contrasena_bd, $nombre_bd);

// Verificar la conexión
if ($conn->connect_error) {
    // Si hay un error, lo mostramos y terminamos la ejecución
    die("Error de conexión: " . $conn->connect_error);
}

// Si la conexión es exitosa, no pasa nada, el script continúa.
// Este archivo no mostrará nada en el navegador si todo va bien.
?>