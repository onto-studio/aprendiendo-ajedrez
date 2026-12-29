// Final 97: Torre y peón contra alfil. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f97",
  "numero": 97,
  "titulo": "Torre y peón contra alfil",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre y peón contra alfil",
      "texto": "Con el peón en quinta todavía hay forma de ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5k2/1R6/8/4KP2/2b5/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Jugando bien, esto se gana."
        },
        {
          "di": "Con el peón en quinta todavía hay forma de ganar.",
          "hacer": []
        },
        {
          "di": "Avanza el peón cuando tu rey esté bien puesto.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f97-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "5k2/1R6/8/4KP2/2b5/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "f8"
          ]
        },
        "solucion": [
          "f8"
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
      "id": "f97-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5k2/1R6/8/4KP2/2b5/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf6 Kg8",
          "di": "Tu rey va a f6. El rey rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Kg7",
          "di": "Tu rey va a e7. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Rb6 Bf7",
          "di": "Tu torre va a b6. El alfil rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "f6+ Kg6",
          "di": "Tu peón va a f6 y da jaque. El rey rival va a g6. Avanza el peón cuando tu rey esté bien puesto.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f97-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "5k2/1R6/8/4KP2/2b5/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
