/*1.  (2.5 puntos) A partir de un array de enteros nos piden diseñar un método que elimine 
todos los números  que coincidan con un un número dado. Por ejemplo, si el array es 
{3,2,1,5,3,1,6} y eliminamos los 1, el array resultado sería: {3,2,5,3,6}. Observa que el array 
resultado tiene una dimensión diferente al array original. Realiza un método que implemente 
el algoritmo anterior con la siguiente cabecera: 
public int[] EliminarNumeroEnArray (int numeros[], int numeroEliminar) 
Implementa un método main y prueba el ejemplo anterior y dos ejemplos que tu consideres. 
En todos los casos, muestra el array original y el array resultado del borrado.*/ 
public class prueba1main {
    public static void main(String[] args) {
        prueba1main obj = new prueba1main();
        obj.EliminarNumeroEnArray(new int[]{3,2,1,5,3,1,6}, 1);
        obj.EliminarNumeroEnArray(new int[]{1,1,1,1}, 1);
        obj.EliminarNumeroEnArray(new int[]{7,8,9,10}, 8);
    }
}