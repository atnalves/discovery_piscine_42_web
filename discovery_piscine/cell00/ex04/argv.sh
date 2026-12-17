#!/bin/bash
if [[ "$#" -eq 0 ]]; then
    echo "No arguments supplied"
elif [[ "$#" -eq 1 ]]; then
    echo "$1"
elif [[ "$#" -eq 2 ]]; then
    echo "$1"
    echo "$2"
elif [[ "$#" -eq 3 ]]; then
    echo "$1"
    echo "$2"
    echo "$3"
else
    echo "too many args"
fi


# $# ve o n de argumentos e e se for igual a 0 retorna a frase
#$numero, acede  as posicoes aos argumentos nas posicoes (numero ate 3 porque e o maximo dados pelo enunciado
#fi fecha o o if
#-n verifca o comprimento da string. se >0 devolve 
