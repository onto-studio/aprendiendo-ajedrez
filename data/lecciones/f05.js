// Final 5: Encerrar al rey en la orilla. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f05",
  "numero": 5,
  "titulo": "Encerrar al rey en la orilla",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Encerrar al rey en la orilla",
      "texto": "También se hace tablas encerrando al rey rival junto a la orilla.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/p7/8/1k6/3K4/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón va hacia a1 y su rey quiere ayudarlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a5",
                "a1"
              ]
            }
          ]
        },
        {
          "di": "Cuando su rey va a la orilla, ponte en c2.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d2",
                "c1"
              ]
            },
            {
              "mover": [
                "b3",
                "a2"
              ]
            },
            {
              "mover": [
                "c1",
                "c2"
              ]
            }
          ]
        },
        {
          "di": "Le cierras b1, b2 y b3: su rey queda encerrado delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d2",
                "c1"
              ]
            },
            {
              "mover": [
                "b3",
                "a2"
              ]
            },
            {
              "mover": [
                "c1",
                "c2"
              ]
            },
            {
              "marcar": [
                "b1",
                "b2",
                "b3"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: no dejes que su rey salga de delante de su propio peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d2",
                "c1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f05-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/p7/8/1k6/3K4/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "d2",
        "destino": "c1",
        "solucion": [
          "d2c1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c1.",
        "pistas": {
          "no-cumple-objetivo": "No dejes que su rey salga de delante de su propio peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f05-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/p7/8/8/k7/2K5 w - - 2 2",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "c2",
        "solucion": [
          "c1c2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c2.",
        "pistas": {
          "no-cumple-objetivo": "No dejes que su rey salga de delante de su propio peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f05-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/p7/k7/2K5 w - - 0 4",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "c2",
        "solucion": [
          "c1c2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c2.",
        "pistas": {
          "no-cumple-objetivo": "No dejes que su rey salga de delante de su propio peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f05-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/p7/8/1k6/3K4/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc1 Ka2",
          "di": "Tu rey va a c1. Es la única que salva. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Kc2 a4",
          "di": "Tu rey va a c2. Es la única que salva. El peón rival va a a4.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Kc1 a3",
          "di": "Tu rey va a c1. El peón rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Kc2 Ka1",
          "di": "Tu rey va a c2. Es la única que salva. El rey rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Kc1",
          "di": "Tu rey va a c1. No dejes que su rey salga de delante de su propio peón.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f05-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/p7/8/1k6/3K4/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
