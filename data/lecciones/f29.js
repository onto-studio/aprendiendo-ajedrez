// Final 29: El peón que vence a la torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f29",
  "numero": 29,
  "titulo": "El peón que vence a la torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El peón que vence a la torre",
      "texto": "Un peón muy avanzado, bien apoyado, puede ganar a la torre.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/2P2k2/3K1r2/8/8/8/8/8 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón amenaza coronar en c8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c7",
                "c8"
              ]
            },
            {
              "marcar": [
                "c8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "La torre dará jaques: tu rey baja para escapar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d5",
                "d4",
                "d3",
                "c2"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Luego vuelve a subir por el otro lado, hasta quedar junto al peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b3",
                "b4",
                "b5",
                "b6",
                "b7"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "c8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: acerca tu rey esquivando los jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d6",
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
        "id": "f29-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/2P2k2/3K1r2/8/8/8/8/8 w - - 1 1",
        "objetivo": "llega",
        "pieza": "d6",
        "destino": "d5",
        "solucion": [
          "d6d5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d5.",
        "pistas": {
          "no-cumple-objetivo": "Acerca tu rey esquivando los jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f29-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/2P2k2/3K1r2/8/8/8/8/8 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd5 Rf5+",
          "di": "Tu rey va a d5. Es la única que gana. La torre rival va a f5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Rf4+",
          "di": "Tu rey va a d4. La torre rival va a f4 y da jaque.",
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
          "san": "Kd3 Rf3+",
          "di": "Tu rey va a d3. La torre rival va a f3 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "d3"
              ]
            }
          ]
        },
        {
          "san": "Kc2 Rf2+",
          "di": "Tu rey va a c2. La torre rival va a f2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Kb3 Rf3+",
          "di": "Tu rey va a b3. La torre rival va a f3 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Kb4 Rf4+",
          "di": "Tu rey va a b4. La torre rival va a f4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Kb5 Rf5+",
          "di": "Tu rey va a b5. La torre rival va a f5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Rf6+",
          "di": "Tu rey va a b6. La torre rival va a f6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "Kb7",
          "di": "Tu rey va a b7. Acerca tu rey esquivando los jaques.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "b7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f29-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/2P2k2/3K1r2/8/8/8/8/8 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
