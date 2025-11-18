//1. Escribe un programa que incremente la hora de un reloj. Se pedirán por 
//teclado la hora, minutos y segundos, así como cuántos segundos se 
//desea incrementar la hora introducida. La aplicación mostrará la nueva 
//hora. Por ejemplo, si las 13:59:51 se incrementan en 10 segundos, 
//resultan las 14:00:01. Crea un proyecto y una clase Main. 
//2. Realiza un función que implemente el ejercicio anterior. Crea un 
//proyecto y una  clase FuncionesHorarias. 
//3. Añade al proyecto anterior un método que imprima la hora hora en los 
//formatos: hh:mm:ss ,  hh:mm y número de minutos  desde las 12 de la 
//noche. 
//NOTA: No se puede usar StringBuilder ni array.  
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Introduce la hora: ");
        int hora = scanner.nextInt();
        System.out.print("Introduce los minutos: ");
        int minutos = scanner.nextInt();
        System.out.print("Introduce los segundos: ");
        int segundos = scanner.nextInt();
        System.out.print("Introduce cuántos segundos deseas incrementar: ");
        int incremento = scanner.nextInt();

        FuncionesHorarias funciones = new FuncionesHorarias();
        funciones.incrementarHora(hora, minutos, segundos, incremento);
    }
}

class FuncionesHorarias {
    public void incrementarHora(int hora, int minutos, int segundos, int incremento) {
        // Convertir todo a segundos
        int totalSegundos = hora * 3600 + minutos * 60 + segundos + incremento;

        // Calcular la nueva hora, minutos y segundos
        totalSegundos = totalSegundos % 86400; // Asegurarse de que no exceda un día
        int nuevaHora = totalSegundos / 3600;
        int nuevosMinutos = (totalSegundos % 3600) / 60;
        int nuevosSegundos = totalSegundos % 60;

        // Imprimir la nueva hora en diferentes formatos
        imprimirHora(nuevaHora, nuevosMinutos, nuevosSegundos);
    }

    public void imprimirHora(int hora, int minutos, int segundos) {
        // Formato hh:mm:ss
        System.out.printf("Hora en formato hh:mm:ss -> %02d:%02d:%02d%n", hora, minutos, segundos);
        
        // Formato hh:mm
        System.out.printf("Hora en formato hh:mm -> %02d:%02d%n", hora, minutos);
        
        // Número de minutos desde las 12 de la noche
        int totalMinutosDesdeMedianoche = hora * 60 + minutos;
        System.out.printf("Número de minutos desde las 12 de la noche -> %d minutos%n", totalMinutosDesdeMedianoche);
    }
}