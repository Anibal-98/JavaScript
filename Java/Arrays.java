import java.util.Arrays;

class ArraysExample
{
    private static int[] buscarTodos(int t[], int clave)
    {
        int[] tabla = new int[0];

        int i = 0;
        while (i < t.length)
        {
            if (t[i] == clave)
            {
                tabla = Arrays.copyOf(tabla, tabla.length + 1);
                tabla[tabla.length - 1] = i;
            }
            i++;
        }
        return tabla;
    }

    public static void main(String[] args) 
    {
        int t[] = {1, 2, 3, 4, 5, 2, 3, 2, 2, 1};

        int array[] = buscarTodos(t, 23);
        System.out.println(Arrays.toString(array));
        // no Scanner used, so nothing to close
    }
}

