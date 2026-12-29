// Final 86: Triangulación. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f86",
  "numero": 86,
  "titulo": "Triangulación",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Triangulación",
      "texto": "Dar una vuelta en triángulo con el rey pasa el turno al rival.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "El triángulo: d5, d4 y c4.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d5",
                "d4"
              ]
            },
            {
              "flecha": [
                "d4",
                "c4"
              ]
            },
            {
              "flecha": [
                "c4",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "Das la vuelta mientras su rey espera.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d5",
                "d4"
              ]
            },
            {
              "mover": [
                "c8",
                "d8"
              ]
            },
            {
              "mover": [
                "d4",
                "c4"
              ]
            },
            {
              "mover": [
                "d8",
                "c8"
              ]
            },
            {
              "mover": [
                "c4",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "Es la misma posición, pero ahora le toca a él.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d5",
                "d4"
              ]
            },
            {
              "mover": [
                "c8",
                "d8"
              ]
            },
            {
              "mover": [
                "d4",
                "c4"
              ]
            },
            {
              "mover": [
                "d8",
                "c8"
              ]
            },
            {
              "mover": [
                "c4",
                "d5"
              ]
            },
            {
              "marcar": [
                "d5"
              ],
              "tipo": "sol"
            },
            {
              "marcar": [
                "c8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: tres jugadas para volver al mismo sitio, pero le toca a él.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d5",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f86-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/2k5/p1P5/P2K4/8/8/8/8 w - - 6 4",
        "objetivo": "llega",
        "pieza": "d5",
        "destino": "c5",
        "solucion": [
          "d5c5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c5.",
        "pistas": {
          "no-cumple-objetivo": "Tres jugadas para volver al mismo sitio, pero le toca a él.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f86-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd4 Kd8",
          "di": "Tu rey va a d4. El rey rival va a d8.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Kc4 Kc8",
          "di": "Tu rey va a c4. El rey rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Kc7",
          "di": "Tu rey va a d5. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Kc8",
          "di": "Tu rey va a c5. Es la única que gana. El rey rival va a c8. Tres jugadas para volver al mismo sitio, pero le toca a él.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f86-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
