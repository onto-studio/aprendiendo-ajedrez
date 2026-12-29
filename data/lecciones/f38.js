// Final 38: Alfil contra caballo: peón de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f38",
  "numero": 38,
  "titulo": "Alfil contra caballo: peón de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfil contra caballo: peón de torre",
      "texto": "Con el peón en la orilla la diagonal se acorta, pero hay un recurso.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/B6n/7p/6k1/4K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón de torre quiere h1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h3",
                "h1"
              ]
            },
            {
              "marcar": [
                "h1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Alfil a d7 y c6: mira la diagonal larga.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a4",
                "d7"
              ]
            },
            {
              "mover": [
                "h3",
                "h2"
              ]
            },
            {
              "mover": [
                "d7",
                "c6"
              ]
            },
            {
              "marcar": "linea:c6-h1",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "El alfil se entrega en h1 y el peón desaparece.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a4",
                "d7"
              ]
            },
            {
              "mover": [
                "h3",
                "h2"
              ]
            },
            {
              "mover": [
                "d7",
                "c6"
              ]
            },
            {
              "mover": [
                "g2",
                "g1"
              ]
            },
            {
              "mover": [
                "c6",
                "h1"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: busca la casilla desde la que el alfil se entrega por el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a4",
                "d7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f38-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/B6n/7p/6k1/4K3 w - - 0 1",
        "objetivo": "llega",
        "pieza": "a4",
        "destino": "d7",
        "solucion": [
          "a4d7"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a d7.",
        "pistas": {
          "no-cumple-objetivo": "Busca la casilla desde la que el alfil se entrega por el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f38-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/3B4/8/8/7n/8/6kp/4K3 w - - 0 2",
        "objetivo": "llega",
        "pieza": "d7",
        "destino": "c6",
        "solucion": [
          "d7c6"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a c6 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Busca la casilla desde la que el alfil se entrega por el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f38-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2B5/8/7n/8/7p/4K1k1 w - - 2 3",
        "objetivo": "llega",
        "pieza": "c6",
        "destino": "h1",
        "solucion": [
          "c6h1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a h1.",
        "pistas": {
          "no-cumple-objetivo": "Busca la casilla desde la que el alfil se entrega por el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f38-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/8/B6n/7p/6k1/4K3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bd7 h2",
          "di": "Tu alfil va a d7. Es la única que salva. El peón rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Bc6+ Kg1",
          "di": "Tu alfil va a c6 y da jaque. Es la única que salva. El rey rival va a g1.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Bh1 Kxh1",
          "di": "Tu alfil va a h1. Es la única que salva. El rey rival come en h1.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "h1"
              ]
            }
          ]
        },
        {
          "san": "Kf2 Nf3",
          "di": "Tu rey va a f2. Es la única que salva. El caballo rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Kf1 Nd2+",
          "di": "Tu rey va a f1. Es la única que salva. El caballo rival va a d2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Kf2 Ne4+",
          "di": "Tu rey va a f2. Es la única que salva. El caballo rival va a e4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Kf1",
          "di": "Tu rey va a f1. Es la única que salva. Busca la casilla desde la que el alfil se entrega por el peón.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "f1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f38-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/B6n/7p/6k1/4K3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
