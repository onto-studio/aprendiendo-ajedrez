// Final 80: Peones de alfil trabados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f80",
  "numero": 80,
  "titulo": "Peones de alfil trabados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones de alfil trabados",
      "texto": "Ocupar una casilla clave no siempre alcanza para ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/5p2/3k4/5P2/8/6K1 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Avanza f4: los peones quedan trabados.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f3",
                "f4"
              ]
            }
          ]
        },
        {
          "di": "Deja que coman f4 y ponte frente a su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f3",
                "f4"
              ]
            },
            {
              "mover": [
                "d4",
                "e4"
              ]
            },
            {
              "mover": [
                "g1",
                "g2"
              ]
            },
            {
              "mover": [
                "e4",
                "f4"
              ]
            },
            {
              "mover": [
                "g2",
                "f2"
              ]
            }
          ]
        },
        {
          "di": "Cara a cara con su rey, no lo dejas pasar: tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f3",
                "f4"
              ]
            },
            {
              "mover": [
                "d4",
                "e4"
              ]
            },
            {
              "mover": [
                "g1",
                "g2"
              ]
            },
            {
              "mover": [
                "e4",
                "f4"
              ]
            },
            {
              "mover": [
                "g2",
                "f2"
              ]
            },
            {
              "marcar": [
                "e3",
                "f3",
                "g3"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: a veces se salva la partida dejando caer un peón.",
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
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f80-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5p2/3k4/5P2/8/6K1 w - - 0 1",
        "objetivo": "llega",
        "pieza": "f3",
        "destino": "f4",
        "solucion": [
          "f3f4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu peón va a f4.",
        "pistas": {
          "no-cumple-objetivo": "A veces se salva la partida dejando caer un peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f80-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5p2/5k2/8/6K1/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "g2",
        "destino": "f2",
        "solucion": [
          "g2f2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f2.",
        "pistas": {
          "no-cumple-objetivo": "A veces se salva la partida dejando caer un peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f80-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5p2/4k3/8/5K2/8 w - - 2 4",
        "objetivo": "llega",
        "pieza": "f2",
        "destino": "e2",
        "solucion": [
          "f2e2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e2.",
        "pistas": {
          "no-cumple-objetivo": "A veces se salva la partida dejando caer un peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f80-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/5p2/3k4/5P2/8/6K1 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "f4 Ke4",
          "di": "Tu peón va a f4. Es la única que salva. El rey rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Kg2 Kxf4",
          "di": "Tu rey va a g2. El rey rival come en f4.",
          "hacer": [
            {
              "flecha": [
                "g1",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Kf2 Ke4",
          "di": "Tu rey va a f2. Es la única que salva. El rey rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Ke2 f4",
          "di": "Tu rey va a e2. Es la única que salva. El peón rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Kf2 f3",
          "di": "Tu rey va a f2. Es la única que salva. El peón rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Kf1 Ke3",
          "di": "Tu rey va a f1. Es la única que salva. El rey rival va a e3.",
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
          "san": "Ke1 f2+",
          "di": "Tu rey va a e1. Es la única que salva. El peón rival va a f2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kf1 Kf3",
          "di": "Tu rey va a f1. Es la única que salva. El rey rival va a f3. A veces se salva la partida dejando caer un peón.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "f1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f80-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/5p2/3k4/5P2/8/6K1 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
