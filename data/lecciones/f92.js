// Final 92: La ruptura. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas con Stockfish. Textos originales (CC BY 4.0).
export default {
  "id": "f92",
  "numero": 92,
  "titulo": "La ruptura",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La ruptura",
      "texto": "Con los reyes lejos, sacrificar peones puede abrir paso a uno.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Primero avanza el peón del centro: b6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            }
          ]
        },
        {
          "di": "Después c6: te comen, pero se abren los caminos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            },
            {
              "mover": [
                "a7",
                "b6"
              ]
            },
            {
              "mover": [
                "c5",
                "c6"
              ]
            },
            {
              "mover": [
                "b7",
                "c6"
              ]
            }
          ]
        },
        {
          "di": "El peón a queda libre y su rey no lo alcanza.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            },
            {
              "mover": [
                "a7",
                "b6"
              ]
            },
            {
              "mover": [
                "c5",
                "c6"
              ]
            },
            {
              "mover": [
                "b7",
                "c6"
              ]
            },
            {
              "mover": [
                "a5",
                "a6"
              ]
            },
            {
              "flecha": [
                "a6",
                "a8"
              ]
            },
            {
              "marcar": [
                "a8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: empuja el peón del centro primero.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f92-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1",
        "objetivo": "llega",
        "pieza": "b5",
        "destino": "b6",
        "solucion": [
          "b5b6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a b6.",
        "pistas": {
          "no-cumple-objetivo": "Empuja el peón del centro primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f92-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1pp5/1p6/P1P5/8/4k3/8/4K3 w - - 0 2",
        "objetivo": "llega",
        "pieza": "c5",
        "destino": "c6",
        "solucion": [
          "c5c6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a c6.",
        "pistas": {
          "no-cumple-objetivo": "Empuja el peón del centro primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f92-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/2p5/1pp5/P7/8/4k3/8/4K3 w - - 0 3",
        "objetivo": "llega",
        "pieza": "a5",
        "destino": "a6",
        "solucion": [
          "a5a6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a6.",
        "pistas": {
          "no-cumple-objetivo": "Empuja el peón del centro primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f92-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "b6 axb6",
          "di": "Tu peón va a b6. Es la única que gana. El peón rival come en b6.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "c6 bxc6",
          "di": "Tu peón va a c6. Es la única que gana. El peón rival come en c6.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "a6 c5",
          "di": "Tu peón va a a6. Es la única que gana. El peón rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "a7 c4",
          "di": "Tu peón va a a7. El peón rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "Kd1 c3",
          "di": "Tu rey va a d1. El peón rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "a8=Q b5",
          "di": "Tu peón corona en a8. El peón rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a8"
              ]
            }
          ]
        },
        {
          "san": "Qd5 c2+",
          "di": "Tu dama va a d5. El peón rival va a c2 y da jaque. Empuja el peón del centro primero.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "d5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f92-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
