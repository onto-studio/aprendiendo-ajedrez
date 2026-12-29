// Final 83: El peón pasado lejano. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f83",
  "numero": 83,
  "titulo": "El peón pasado lejano",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El peón pasado lejano",
      "texto": "Un peón lejano distrae al rey rival.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/3k3p/3P3P/2K5/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón d, libre, distrae a su rey.",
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
                "d8"
              ]
            }
          ]
        },
        {
          "di": "Tu rey va por el otro lado a comer h6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d4",
                "e5",
                "f5",
                "g6"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "h6"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Él come d5, tú comes h6 y tu peón h corona.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c4",
                "d4"
              ]
            },
            {
              "mover": [
                "d6",
                "d7"
              ]
            },
            {
              "mover": [
                "d4",
                "e5"
              ]
            },
            {
              "mover": [
                "d7",
                "e7"
              ]
            },
            {
              "mover": [
                "e5",
                "f5"
              ]
            },
            {
              "mover": [
                "e7",
                "d6"
              ]
            },
            {
              "mover": [
                "f5",
                "g6"
              ]
            },
            {
              "mover": [
                "d6",
                "d5"
              ]
            },
            {
              "mover": [
                "g6",
                "h6"
              ]
            },
            {
              "mover": [
                "d5",
                "e6"
              ]
            },
            {
              "mover": [
                "h6",
                "g7"
              ]
            },
            {
              "flecha": [
                "h5",
                "h8"
              ]
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: deja que lo persiga y corre a comer los otros.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c4",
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
        "id": "f83-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/3k3p/3P3P/2K5/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "c4",
        "destino": "d4",
        "solucion": [
          "c4d4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "Deja que lo persiga y corre a comer los otros.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f83-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6Kp/3k3P/8/8/8/8 w - - 0 5",
        "objetivo": "llega",
        "pieza": "g6",
        "destino": "h6",
        "solucion": [
          "g6h6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey come en h6.",
        "pistas": {
          "no-cumple-objetivo": "Deja que lo persiga y corre a comer los otros.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f83-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/3k3p/3P3P/2K5/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd4 Kd7",
          "di": "Tu rey va a d4. Es la única que gana. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Ke7",
          "di": "Tu rey va a e5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kf5 Kd6",
          "di": "Tu rey va a f5. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Kxd5",
          "di": "Tu rey va a g6. El rey rival come en d5.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kxh6 Ke6",
          "di": "Tu rey come en h6. Es la única que gana. El rey rival va a e6.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "h6"
              ]
            }
          ]
        },
        {
          "san": "Kg7",
          "di": "Tu rey va a g7. Deja que lo persiga y corre a comer los otros.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "g7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f83-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/3k3p/3P3P/2K5/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
