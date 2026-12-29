// Final 33: Alfiles iguales: la distracción. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f33",
  "numero": 33,
  "titulo": "Alfiles iguales: la distracción",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles iguales: la distracción",
      "texto": "Con alfiles del mismo color se echa al alfil rival o se cambia.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5k2/2K5/3P4/1b5B/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su alfil vigila la casilla d7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b5-e8",
              "tipo": "luz"
            },
            {
              "marcar": [
                "d7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Lleva tu alfil a c6 para ofrecer el cambio.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h5",
                "f3"
              ]
            },
            {
              "mover": [
                "b5",
                "a4"
              ]
            },
            {
              "mover": [
                "f3",
                "c6"
              ]
            }
          ]
        },
        {
          "di": "Si cambian alfiles, tu peón corona: su rey no llega.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h5",
                "f3"
              ]
            },
            {
              "mover": [
                "b5",
                "a4"
              ]
            },
            {
              "mover": [
                "f3",
                "c6"
              ]
            },
            {
              "mover": [
                "a4",
                "c6"
              ]
            },
            {
              "mover": [
                "c7",
                "c6"
              ]
            },
            {
              "flecha": [
                "d6",
                "d8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: ofrece el cambio cuando el peón pueda seguir solo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h5",
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f33-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5k2/2K5/2bP4/8/8/8/8/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "c7",
        "destino": "c6",
        "solucion": [
          "c7c6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey come en c6.",
        "pistas": {
          "no-cumple-objetivo": "Ofrece el cambio cuando el peón pueda seguir solo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f33-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4k3/8/2KP4/8/8/8/8/8 w - - 1 4",
        "objetivo": "llega",
        "pieza": "c6",
        "destino": "c7",
        "solucion": [
          "c6c7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c7.",
        "pistas": {
          "no-cumple-objetivo": "Ofrece el cambio cuando el peón pueda seguir solo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f33-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5k2/2K5/3P4/1b5B/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bf3 Ba4",
          "di": "Tu alfil va a f3. El alfil rival va a a4.",
          "hacer": [
            {
              "flecha": [
                "h5",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Bc6 Bxc6",
          "di": "Tu alfil va a c6. El alfil rival come en c6.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kxc6 Ke8",
          "di": "Tu rey come en c6. Es la única que gana. El rey rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kc7 Kf7",
          "di": "Tu rey va a c7. Es la única que gana. El rey rival va a f7. Ofrece el cambio cuando el peón pueda seguir solo.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f33-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "5k2/2K5/3P4/1b5B/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
