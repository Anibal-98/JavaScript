public class prueba1metodo {
    public int[] EliminarNumeroEnArray(int[] numeros, int numeroEliminar) {
        System.out.print("Array original: ");
        imprimirArray(numeros);

        int contador = 0;
        for (int num : numeros) {
            if (num != numeroEliminar) contador++;
        }

        int[] resultado = new int[contador];
        int idx = 0;
        for (int num : numeros) {
            if (num != numeroEliminar) {
                resultado[idx++] = num;
            }
        }

        System.out.print("Array resultado: ");
        imprimirArray(resultado);
        System.out.println();
        return resultado;
    }

    public void imprimirArray(int[] array) {
        System.out.print("{");
        for (int i = 0; i < array.length; i++) {
            System.out.print(array[i]);
            if (i < array.length - 1) System.out.print(",");
        }
        System.out.print("}");
    }
}
