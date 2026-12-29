// Final 48: Peón central y peón de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f48",
  "numero": 48,
  "titulo": "Peón central y peón de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón central y peón de torre",
      "texto": "Con un peón en la orilla el defensor tiene menos terreno que cuidar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/bB6/P2k4/3P4/4K3/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su alfil frena el peón a.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a7"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "a6",
                "a7"
              ]
            }
          ]
        },
        {
          "di": "Su rey frena el peón d.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d6"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "d5",
                "d6"
              ]
            }
          ]
        },
        {
          "di": "Tu rey no encuentra por dónde entrar: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b5",
                "c6",
                "b7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: con un poco de atención son tablas.",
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
                "f5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f48-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/bB6/P2k4/3P4/4K3/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a8"
          ]
        },
        "solucion": [
          "a8"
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
      "id": "f48-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/bB6/P2k4/3P4/4K3/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf5 Ke7",
          "di": "Tu rey va a f5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Bb8+",
          "di": "Tu rey va a e5. El alfil rival va a b8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Ba7+",
          "di": "Tu rey va a d4. El alfil rival va a a7 y da jaque.",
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
          "san": "Kc4 Kd6",
          "di": "Tu rey va a c4. El rey rival va a d6. Con un poco de atención son tablas.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "c4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f48-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/bB6/P2k4/3P4/4K3/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
