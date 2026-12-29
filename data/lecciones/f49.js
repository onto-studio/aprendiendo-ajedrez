// Final 49: Peón de alfil y peón de caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f49",
  "numero": 49,
  "titulo": "Peón de alfil y peón de caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de alfil y peón de caballo",
      "texto": "Peones muy separados dan más opciones, pero no siempre ganan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "1b6/1P6/4Bk2/5P2/4K3/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su alfil se queda cuidando b8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "b7",
                "b8"
              ]
            }
          ]
        },
        {
          "di": "Su rey se queda cuidando f5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f6"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        },
        {
          "di": "Tu rey va y viene, pero no puede romper las dos defensas.",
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
                "d5"
              ]
            },
            {
              "marcar": [
                "c6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: rey y alfil se reparten un peón cada uno.",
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
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f49-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "1b6/1P6/4Bk2/5P2/4K3/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "b8"
          ]
        },
        "solucion": [
          "b8"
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
      "id": "f49-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "1b6/1P6/4Bk2/5P2/4K3/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf3 Kg5",
          "di": "Tu rey va a f3. El rey rival va a g5.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Ke4 Kf6",
          "di": "Tu rey va a e4. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Bg3",
          "di": "Tu rey va a d5. El alfil rival va a g3.",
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
          "san": "Kc6 Ke7",
          "di": "Tu rey va a c6. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Bb8",
          "di": "Tu rey va a b6. El alfil rival va a b8. Rey y alfil se reparten un peón cada uno.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "b6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f49-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "1b6/1P6/4Bk2/5P2/4K3/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
