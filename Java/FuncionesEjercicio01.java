package ejercicio01;

public class FuncionesEjercicio01 {

    public int[] EliminarNumeroEnArray(int numeros[], int numeroEliminar) {
        int contador = 0;
        for (int i = 0; i < numeros.length; i++) {
            if (numeros[i] != numeroEliminar) {
                contador++;
            }
        }

        int[] resultado = new int[contador];
        int j = 0;

        for (int i = 0; i < numeros.length; i++) {
            if (numeros[i] != numeroEliminar) {
                resultado[j] = numeros[i];
                j++;
            }
        }

        return resultado;
    }

    public void imprimirArray(int[] array) {
        for (int i = 0; i < array.length; i++) {
            System.out.print(array[i]);
            if (i < array.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.println();
    }

}
