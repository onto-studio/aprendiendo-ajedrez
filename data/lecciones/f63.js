// Final 63: El corte imperfecto. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f63",
  "numero": 63,
  "titulo": "El corte imperfecto",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El corte imperfecto",
      "texto": "Si tu rey queda una fila delante del peón rival, hay defensa.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/2k5/2p5/4K3/7r/8/2R5 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su torre te corta por la fila 3.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a3-h3",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Pero tu rey está una fila delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e4"
              ],
              "tipo": "sol"
            },
            {
              "flecha": [
                "c5",
                "c1"
              ]
            }
          ]
        },
        {
          "di": "Ataca el peón con la torre desde atrás y desde el lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c1",
                "b1"
              ]
            },
            {
              "mover": [
                "h3",
                "g3"
              ]
            },
            {
              "mover": [
                "b1",
                "b2"
              ]
            },
            {
              "flecha": [
                "b2",
                "c2"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: ataca por un lado y por detrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f63-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2k5/2p5/4K3/7r/8/2R5 w - - 0 1",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "b1",
        "solucion": [
          "c1b1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b1.",
        "pistas": {
          "no-cumple-objetivo": "Ataca por un lado y por detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f63-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2k5/8/2p1K3/6r1/1R6/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "e4",
        "destino": "d4",
        "solucion": [
          "e4d4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "Ataca por un lado y por detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f63-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/2k5/2p5/4K3/7r/8/2R5 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb1 Rg3",
          "di": "Tu torre va a b1. Es la única que salva. La torre rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        },
        {
          "san": "Rb2 c4",
          "di": "Tu torre va a b2. El peón rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "b1",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "Kd4 c3",
          "di": "Tu rey va a d4. Es la única que salva. El peón rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Rb1 c2",
          "di": "Tu torre va a b1. El peón rival va a c2. Ataca por un lado y por detrás.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "b1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f63-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/2k5/2p5/4K3/7r/8/2R5 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
