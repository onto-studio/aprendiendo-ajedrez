// Final 61: Lado largo y temas de mate. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f61",
  "numero": 61,
  "titulo": "Lado largo y temas de mate",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Lado largo y temas de mate",
      "texto": "Tu torre corta y además amenaza mate.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3r4/8/k7/8/3P4/3K4/8/1R6 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "La torre en b1 encierra a su rey en la orilla.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b1-b8",
              "tipo": "luz"
            },
            {
              "marcar": [
                "a6"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Si tu rey se acerca, aparecen amenazas de mate.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c4",
                "c5",
                "c6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Entonces el peón avanza solo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d4",
                "d8"
              ]
            },
            {
              "marcar": [
                "d8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: atento a las amenazas de mate: ahorran mucho trabajo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d3",
                "c4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f61-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "3r4/8/k7/8/3P4/3K4/8/1R6 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d8"
          ]
        },
        "solucion": [
          "d8"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f61-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3r4/8/k7/8/3P4/3K4/8/1R6 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc4 Rc8+",
          "di": "Tu rey va a c4. La torre rival va a c8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Rd8+",
          "di": "Tu rey va a d5. La torre rival va a d8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Rc8+",
          "di": "Tu rey va a c6. La torre rival va a c8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kd7 Rc2",
          "di": "Tu rey va a d7. La torre rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "d5",
          "di": "Tu peón va a d5. Atento a las amenazas de mate: ahorran mucho trabajo.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "d5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f61-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "3r4/8/k7/8/3P4/3K4/8/1R6 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
