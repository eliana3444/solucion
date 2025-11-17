namespace solucion
{
    using System;

    public class TiendaBarrio
    {
        public static void Main(string[] args)
        {
            string usuarioDefecto = "eli";
            string contrasenaDefecto = "20005";

            string usuarioIngresado;
            string contrasenaIngresada;
            bool autenticado = false; 

            Console.WriteLine("=== Sistema de Gestión de Tienda de Barrio ===");

     
            do
            {
                Console.WriteLine("--- Autenticación Requerida ---");

                Console.Write("Ingrese usuario: ");
                usuarioIngresado = Console.ReadLine();

                Console.Write("Ingrese contraseña: ");
                contrasenaIngresada = Console.ReadLine();

               
                if (usuarioIngresado == usuarioDefecto && contrasenaIngresada == contrasenaDefecto)
                {
                    
                    autenticado = true;
                    Console.WriteLine("Bienvenido al sistema");

                   
                    Console.WriteLine("-------- Menú Principal--------");
                    Console.WriteLine("1. Venta de Productos");
                    Console.WriteLine("2. Gestión de Inventario");
                    Console.WriteLine("3. Gestión de Usuarios");
                    Console.WriteLine("4. Salir");
                }
                else
                {
                    
                    Console.WriteLine("Error de autenticación. Usuario o contraseña incorrectos.");
                }

            } while (autenticado == false); 
            Console.WriteLine("Presione cualquier tecla para salir");
            Console.ReadKey();
        }
    }

















}


