package ejercicio01;

public class PrincipalEjercicio01 {

    public static void main(String[] args) {
    	
    	FuncionesEjercicio01 fun = new FuncionesEjercicio01();
        
    	int[] ejemplo1 = {3, 2, 1, 5, 3, 1, 6};
        int[] ejemplo2 = {1, 4, 1, 2, 1};
        int[] ejemplo3 = {1, 8, 1, 10};

        System.out.println("Array ejemplo 1:");
        System.out.print("Array original: ");
        fun.imprimirArray(ejemplo1);
        System.out.print("Resultado: ");
        fun.imprimirArray(fun.EliminarNumeroEnArray(ejemplo1, 1));

        System.out.println("\nArray ejemplo 2:");
        System.out.print("Array original: ");
        fun.imprimirArray(ejemplo2);
        System.out.print("Resultado: ");
        fun.imprimirArray(fun.EliminarNumeroEnArray(ejemplo2, 1));

        System.out.println("\nArray ejemplo 3:");
        System.out.print("Array original: ");
        fun.imprimirArray(ejemplo3);
        System.out.print("Resultado: ");
        fun.imprimirArray(fun.EliminarNumeroEnArray(ejemplo3, 1));
    }




}
 /*
A partir de un array de enteros nos piden diseñar un método que
elimine todos los números que coincidan con un un número dado.
Por ejemplo, si el array es {3,2,1,5,3,1,6} y eliminamos los 1, el
array resultado sería: {3,2,5,3,6}. Observa que el array resultado
tiene una dimensión diferente al array original. Realiza un método
que implemente el algoritmo anterior con la siguiente cabecera:

public int[] EliminarNumeroEnArray (int numeros[], int numeroEliminar)
Implementa un método main y prueba el ejemplo anterior y dos
ejemplos que tu consideres. En todos los casos, muestra el array
original y el array resultado del borrado.
*/