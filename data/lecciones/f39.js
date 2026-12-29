// Final 39: Alfil y peón en séptima. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f39",
  "numero": 39,
  "titulo": "Alfil y peón en séptima",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfil y peón en séptima",
      "texto": "Contra un caballo, el alfil gana tiempos con facilidad.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "2K5/3Pkn2/8/8/8/5B2/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón está a un paso de d8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d7",
                "d8"
              ]
            },
            {
              "marcar": [
                "d8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "El caballo cuida d8 desde f7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f7",
                "d8"
              ]
            },
            {
              "marcar": [
                "f7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Alfil a d5: ataca al caballo y ya no puede cumplir las dos cosas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c8",
                "c7"
              ]
            },
            {
              "mover": [
                "f7",
                "d8"
              ]
            },
            {
              "mover": [
                "f3",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: espera con una jugada de alfil y el caballo se queda sin sitio.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c8",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f39-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "2K5/3Pkn2/8/8/8/5B2/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d8"
          ]
        },
        "solucion": [
          "d8"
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
      "id": "f39-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "2K5/3Pkn2/8/8/8/5B2/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc7 Nd8",
          "di": "Tu rey va a c7. El caballo rival va a d8.",
          "hacer": [
            {
              "flecha": [
                "c8",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Bd5 Kf6",
          "di": "Tu alfil va a d5. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kxd8 Ke5",
          "di": "Tu rey come en d8. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Kxd5",
          "di": "Tu rey va a e7. El rey rival come en d5. Espera con una jugada de alfil y el caballo se queda sin sitio.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f39-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "2K5/3Pkn2/8/8/8/5B2/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
