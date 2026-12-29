// Final 45: Peones en la misma diagonal. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f45",
  "numero": 45,
  "titulo": "Peones en la misma diagonal",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones en la misma diagonal",
      "texto": "Un solo alfil puede vigilar los dos peones desde una diagonal.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/2bB4/2P5/6k1/4K3/5P2/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Desde c7 su alfil frena tu peón c.",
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
                "c7"
              ]
            },
            {
              "marcar": [
                "c7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Y en la misma diagonal vigila f4, delante de tu otro peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b8-h2",
              "tipo": "luz"
            },
            {
              "marcar": [
                "f4"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Mientras no salga de esa diagonal, no puedes pasar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b8-h2",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Recuerda: el que defiende no se mueve de su puesto.",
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
                "d5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f45-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/2bB4/2P5/6k1/4K3/5P2/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "c8"
          ]
        },
        "solucion": [
          "c8"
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
      "id": "f45-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/2bB4/2P5/6k1/4K3/5P2/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd5 Kf6",
          "di": "Tu rey va a d5. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Ke7",
          "di": "Tu rey va a c5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Kb5 Bf4",
          "di": "Tu rey va a b5. El alfil rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Kd8",
          "di": "Tu rey va a b6. El rey rival va a d8. El que defiende no se mueve de su puesto.",
          "hacer": [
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
      "tipo": "partida",
      "id": "f45-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/2bB4/2P5/6k1/4K3/5P2/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
