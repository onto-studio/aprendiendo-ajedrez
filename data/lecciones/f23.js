// Final 23: El rey fuerte detrás del peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f23",
  "numero": 23,
  "titulo": "El rey fuerte detrás del peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El rey fuerte detrás del peón",
      "texto": "Si tu rey está detrás del peón, el rival puede lograr tablas.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7R/8/2K5/8/1pk5/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón quiere llegar a b1.",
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
              "marcar": [
                "b1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Jaque de lado en h4.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h8",
                "h4"
              ]
            },
            {
              "flecha": [
                "h4",
                "c4"
              ]
            }
          ]
        },
        {
          "di": "Su rey va por delante del peón y el tuyo llega por detrás: el rival se defiende.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c6",
                "c5"
              ]
            },
            {
              "marcar": [
                "c3"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: da jaques desde un lado y no dejes que el peón avance gratis.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h8",
                "h4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f23-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "7R/8/2K5/8/1pk5/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "b1"
          ]
        },
        "solucion": [
          "b1"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f23-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7R/8/2K5/8/1pk5/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rh4+ Kc3",
          "di": "Tu torre va a h4 y da jaque. El rey rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Kc5 b3",
          "di": "Tu rey va a c5. El peón rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Rh3+ Kc2",
          "di": "Tu torre va a h3 y da jaque. El rey rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h3"
              ]
            }
          ]
        },
        {
          "san": "Kc4 b2",
          "di": "Tu rey va a c4. El peón rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Rh2+ Kc1",
          "di": "Tu torre va a h2 y da jaque. El rey rival va a c1.",
          "hacer": [
            {
              "flecha": [
                "h3",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Kc3",
          "di": "Tu rey va a c3. Da jaques desde un lado y no dejes que el peón avance gratis.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "c3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f23-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "7R/8/2K5/8/1pk5/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
