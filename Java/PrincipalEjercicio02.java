package ejercicio02;

public class PrincipalEjercicio02 {

    public static void main(String[] args) {
    	
    	FuncionesEjercicio02 fun = new FuncionesEjercicio02();
    	
        int[] ejemplo1 = {4, 5, 6, 1, 2, 3, 7, 8, 9};
        int[] ejemplo2 = {2, 1, 6, 4, 8, 3, 7, 5, 9};
        int[] ejemplo3 = {3, 1, 6, 4, 8, 3, 7, 5, 4};

        System.out.println("Array 1: " + fun.array1Al9BienFormado(ejemplo1));
        System.out.println("Array 2: " + fun.array1Al9BienFormado(ejemplo2));
        System.out.println("Array 3: " + fun.array1Al9BienFormado(ejemplo3));
    }

}
 /*
Tenemos un array de 9 posiciones, en cada celda hay un entero
entre 1 y 9. Ejemplo de array serán: {4,5,6,1,2,3, 7,8,9},
{2,1,6,4,8,3,7,5,9} o {3,1,6,4,8,3,7,5,4}. Necesitamos un método
que devuelva true si en las celdas aparecen los números del 1 al 9
en cualquier orden y falso en cualquier otro caso (por tanto, en los
dos ejemplos anteriores devolverá true y en el último falso. La

función tiene la siguiente cabecera:
	public boolean array1Al9BienFormado ( int [] array1al9 )
Implementa un método main y prueba, al menos, los ejemplos anteriores.
*/