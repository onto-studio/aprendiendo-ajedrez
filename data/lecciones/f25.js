// Final 25: La torre frente al peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f25",
  "numero": 25,
  "titulo": "La torre frente al peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La torre frente al peón",
      "texto": "A veces basta con esperar para que el rival quede obligado a moverse mal.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/5K2/8/4pk2/4R3/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "La torre mira al peón desde atrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e4",
                "e2"
              ]
            },
            {
              "marcar": "linea:e2-e5",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Cuando el peón avanza, baja la torre a e1 y espera.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e4",
                "e2"
              ]
            },
            {
              "mover": [
                "e5",
                "e4"
              ]
            },
            {
              "mover": [
                "e2",
                "e1"
              ]
            },
            {
              "flecha": [
                "e1",
                "e4"
              ]
            }
          ]
        },
        {
          "di": "Ahora es el rival quien debe moverse, y tu rey se acerca.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e4",
                "e2"
              ]
            },
            {
              "mover": [
                "e5",
                "e4"
              ]
            },
            {
              "mover": [
                "e2",
                "e1"
              ]
            },
            {
              "mover": [
                "f5",
                "e5"
              ]
            },
            {
              "mover": [
                "f7",
                "e7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: una jugada de espera de la torre puede ganar la partida.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e4",
                "e2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f25-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5K2/8/5k2/4p3/8/4R3/8 w - - 0 2",
        "objetivo": "llega",
        "pieza": "e2",
        "destino": "e1",
        "solucion": [
          "e2e1"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a e1.",
        "pistas": {
          "no-cumple-objetivo": "Una jugada de espera de la torre puede ganar la partida.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f25-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5K2/8/4k3/4p3/8/8/4R3 w - - 2 3",
        "objetivo": "llega",
        "pieza": "f7",
        "destino": "e7",
        "solucion": [
          "f7e7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e7.",
        "pistas": {
          "no-cumple-objetivo": "Una jugada de espera de la torre puede ganar la partida.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f25-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/3K4/8/4pk2/8/4R3 w - - 0 6",
        "objetivo": "llega",
        "pieza": "d5",
        "destino": "d4",
        "solucion": [
          "d5d4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "Una jugada de espera de la torre puede ganar la partida.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f25-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/5K2/8/4pk2/4R3/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Re2 e4",
          "di": "Tu torre va a e2. El peón rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Re1 Ke5",
          "di": "Tu torre va a e1. Es la única que gana. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Kf4",
          "di": "Tu rey va a e7. Es la única que gana. El rey rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Kd6 Kf3",
          "di": "Tu rey va a d6. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Kd5 e3",
          "di": "Tu rey va a d5. El peón rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kd4",
          "di": "Tu rey va a d4. Es la única que gana. Una jugada de espera de la torre puede ganar la partida.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f25-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/5K2/8/4pk2/4R3/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
