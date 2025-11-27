package ejercicio02;

import java.util.Arrays;

public class FuncionesEjercicio02 {

    public boolean array1Al9BienFormado(int[] array1al9) {
        if (array1al9.length != 9) return false;

        int[] copia = array1al9.clone();
        Arrays.sort(copia);

        for (int i = 0; i < 9; i++) {
            if (copia[i] != i + 1) return false;
        }
        return true;
    }
	
}
// el .sort() y el .clone() lo ha mostrado en clases.
//como me quite puntos por esto me quejo fuertemente
//a el o al otro profe, a quien toque