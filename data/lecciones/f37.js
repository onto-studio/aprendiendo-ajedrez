// Final 37: Alfil contra caballo y peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f37",
  "numero": 37,
  "titulo": "Alfil contra caballo y peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfil contra caballo y peón",
      "texto": "El alfil defiende bien desde lejos una diagonal larga.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "1K6/4B3/8/8/8/2n2p2/5k2/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón quiere coronar en f1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f3",
                "f1"
              ]
            },
            {
              "marcar": [
                "f1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Jaque en c5 y alfil a g1: trabaja desde lejos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e7",
                "c5"
              ]
            },
            {
              "mover": [
                "f2",
                "e2"
              ]
            },
            {
              "mover": [
                "c5",
                "g1"
              ]
            },
            {
              "marcar": "linea:a7-g1",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Si el caballo tapa una diagonal, cámbiate a la otra.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:h2-b8",
              "tipo": "luz"
            },
            {
              "marcar": "linea:a7-g1",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Recuerda: vigila la casilla de coronación sin perder la diagonal.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e7",
                "c5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f37-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1K6/4B3/8/8/8/2n2p2/5k2/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e7",
        "destino": "c5",
        "solucion": [
          "e7c5"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a c5 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Vigila la casilla de coronación sin perder la diagonal.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f37-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1K6/8/8/2B5/8/2n2p2/4k3/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "c5",
        "destino": "g1",
        "solucion": [
          "c5g1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a g1.",
        "pistas": {
          "no-cumple-objetivo": "Vigila la casilla de coronación sin perder la diagonal.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f37-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1K6/8/8/8/8/5p2/4k3/3n2B1 w - - 4 3",
        "objetivo": "llega",
        "pieza": "b8",
        "destino": "c7",
        "solucion": [
          "b8c7"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c7.",
        "pistas": {
          "no-cumple-objetivo": "Vigila la casilla de coronación sin perder la diagonal.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f37-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "1K6/4B3/8/8/8/2n2p2/5k2/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bc5+ Ke2",
          "di": "Tu alfil va a c5 y da jaque. Es la única que salva. El rey rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Bg1 Nd1",
          "di": "Tu alfil va a g1. Es la única que salva. El caballo rival va a d1.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "g1"
              ]
            }
          ]
        },
        {
          "san": "Kc7 Nf2",
          "di": "Tu rey va a c7. Es la única que salva. El caballo rival va a f2.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Bh2 Kf1",
          "di": "Tu alfil va a h2. Es la única que salva. El rey rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "g1",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Be5 Ng4",
          "di": "Tu alfil va a e5. Es la única que salva. El caballo rival va a g4.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Bd4 Ke2",
          "di": "Tu alfil va a d4. Es la única que salva. El rey rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Bg1",
          "di": "Tu alfil va a g1. Es la única que salva. Vigila la casilla de coronación sin perder la diagonal.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "g1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f37-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "1K6/4B3/8/8/8/2n2p2/5k2/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
