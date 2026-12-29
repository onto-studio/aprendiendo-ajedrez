// Final 81: Peones en columnas vecinas. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f81",
  "numero": 81,
  "titulo": "Peones en columnas vecinas",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones en columnas vecinas",
      "texto": "Entregar el peón en el momento justo salva la partida.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/5p2/8/4P1k1/8/7K/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Entrega tu peón en e5.",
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
                "e5"
              ]
            },
            {
              "mover": [
                "f6",
                "e5"
              ]
            }
          ]
        },
        {
          "di": "Ahora toma la oposición con Kg2.",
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
                "e5"
              ]
            },
            {
              "mover": [
                "f6",
                "e5"
              ]
            },
            {
              "mover": [
                "h2",
                "g2"
              ]
            },
            {
              "marcar": [
                "g2"
              ],
              "tipo": "sol"
            },
            {
              "marcar": [
                "g3"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Con la oposición, su peón no pasa.",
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
                "e5"
              ]
            },
            {
              "mover": [
                "f6",
                "e5"
              ]
            },
            {
              "mover": [
                "h2",
                "g2"
              ]
            },
            {
              "marcar": [
                "f2",
                "e2",
                "e1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: avanza para cambiar las casillas clave.",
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
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f81-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/5p2/8/4P1k1/8/7K/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e4",
        "destino": "e5",
        "solucion": [
          "e4e5"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu peón va a e5.",
        "pistas": {
          "no-cumple-objetivo": "Avanza para cambiar las casillas clave.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f81-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/4p3/6k1/8/7K/8 w - - 0 2",
        "objetivo": "llega",
        "pieza": "h2",
        "destino": "g2",
        "solucion": [
          "h2g2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g2.",
        "pistas": {
          "no-cumple-objetivo": "Avanza para cambiar las casillas clave.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f81-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/4p3/5k2/8/6K1/8 w - - 2 3",
        "objetivo": "llega",
        "pieza": "g2",
        "destino": "f2",
        "solucion": [
          "g2f2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f2.",
        "pistas": {
          "no-cumple-objetivo": "Avanza para cambiar las casillas clave.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f81-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/5p2/8/4P1k1/8/7K/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "e5 fxe5",
          "di": "Tu peón va a e5. Es la única que salva. El peón rival come en e5.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kg2 Kf4",
          "di": "Tu rey va a g2. Es la única que salva. El rey rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Kf2 e4",
          "di": "Tu rey va a f2. Es la única que salva. El peón rival va a e4.",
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
          "san": "Ke2 e3",
          "di": "Tu rey va a e2. Es la única que salva. El peón rival va a e3. Avanza para cambiar las casillas clave.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "e2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f81-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/5p2/8/4P1k1/8/7K/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
