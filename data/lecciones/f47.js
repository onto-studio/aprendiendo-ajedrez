// Final 47: El alfil controla la coronación. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f47",
  "numero": 47,
  "titulo": "El alfil controla la coronación",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El alfil controla la coronación",
      "texto": "Aunque los peones estén separados, el alfil puede frenarlos.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/5B2/1p3b2/2k1p3/8/5K2 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Sus peones quieren b1 y e1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b4",
                "b1"
              ]
            },
            {
              "flecha": [
                "e3",
                "e1"
              ]
            }
          ]
        },
        {
          "di": "Tu rey frena el peón e.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f1",
                "e2"
              ]
            },
            {
              "mover": [
                "b4",
                "b3"
              ]
            },
            {
              "mover": [
                "e2",
                "d1"
              ]
            },
            {
              "marcar": [
                "e2",
                "d1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Tu alfil vigila b1 desde la diagonal.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            },
            {
              "marcar": [
                "b1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: mantén el alfil apuntando a donde quieren coronar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f1",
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
        "id": "f47-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5B2/5b2/1pk1p3/4K3/8 w - - 0 2",
        "objetivo": "llega",
        "pieza": "e2",
        "destino": "d1",
        "solucion": [
          "e2d1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d1.",
        "pistas": {
          "no-cumple-objetivo": "Mantén el alfil apuntando a donde quieren coronar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f47-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6B1/8/5b2/1p2p3/1k6/3K4 w - - 6 5",
        "objetivo": "llega",
        "pieza": "g6",
        "destino": "f7",
        "solucion": [
          "g6f7"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a f7.",
        "pistas": {
          "no-cumple-objetivo": "Mantén el alfil apuntando a donde quieren coronar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f47-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/4B3/8/5b2/kp2p3/8/3K4 w - - 10 7",
        "objetivo": "llega",
        "pieza": "e6",
        "destino": "f5",
        "solucion": [
          "e6f5"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a f5.",
        "pistas": {
          "no-cumple-objetivo": "Mantén el alfil apuntando a donde quieren coronar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f47-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/5B2/1p3b2/2k1p3/8/5K2 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ke2 b3",
          "di": "Tu rey va a e2. El peón rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Kd1 Kb4",
          "di": "Tu rey va a d1. Es la única que salva. El rey rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Bh7 Ka3",
          "di": "Tu alfil va a h7. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Bg6 Kb2",
          "di": "Tu alfil va a g6. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Bf7 Ka2",
          "di": "Tu alfil va a f7. Es la única que salva. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "Be6 Ka3",
          "di": "Tu alfil va a e6. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Bf5 b2",
          "di": "Tu alfil va a f5. Es la única que salva. El peón rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Bb1",
          "di": "Tu alfil va a b1. Es la única que salva. Mantén el alfil apuntando a donde quieren coronar.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "b1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f47-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/5B2/1p3b2/2k1p3/8/5K2 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
