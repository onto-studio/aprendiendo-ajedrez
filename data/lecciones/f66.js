// Final 66: La defensa Vancura. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f66",
  "numero": 66,
  "titulo": "La defensa Vancura",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La defensa Vancura",
      "texto": "La torre ataca el peón de costado y lo ata.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "R7/6k1/8/8/8/p7/5K2/r7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu torre va a mirar el peón desde el costado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a8",
                "f8"
              ]
            },
            {
              "flecha": [
                "f8",
                "f3"
              ]
            }
          ]
        },
        {
          "di": "Jaque en f8 y luego a f3: desde ahí atacas a3.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f2",
                "g2"
              ]
            },
            {
              "mover": [
                "g7",
                "f6"
              ]
            },
            {
              "mover": [
                "a8",
                "f8"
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
                "f8",
                "f3"
              ]
            },
            {
              "marcar": "linea:a3-f3",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Si su rey se acerca a la torre, jaques de lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f2",
                "g2"
              ]
            },
            {
              "mover": [
                "g7",
                "f6"
              ]
            },
            {
              "mover": [
                "a8",
                "f8"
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
                "f8",
                "f3"
              ]
            },
            {
              "mover": [
                "e5",
                "d4"
              ]
            },
            {
              "flecha": [
                "f3",
                "f4"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: espera atacando el peón; cuando avance, ponte detrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f2",
                "g2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f66-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5R2/8/8/4k3/8/p7/6K1/r7 w - - 4 3",
        "objetivo": "llega",
        "pieza": "f8",
        "destino": "f3",
        "solucion": [
          "f8f3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f3.",
        "pistas": {
          "no-cumple-objetivo": "Espera atacando el peón; cuando avance, ponte detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f66-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/1k6/p4R2/6K1/r7 w - - 10 6",
        "objetivo": "llega",
        "pieza": "f3",
        "destino": "f4",
        "solucion": [
          "f3f4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f4 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Espera atacando el peón; cuando avance, ponte detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f66-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/5R2/pk6/6K1/r7 w - - 12 7",
        "objetivo": "llega",
        "pieza": "f4",
        "destino": "f3",
        "solucion": [
          "f4f3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f3 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Espera atacando el peón; cuando avance, ponte detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f66-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "R7/6k1/8/8/8/p7/5K2/r7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg2 Kf6",
          "di": "Tu rey va a g2. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Rf8+ Ke5",
          "di": "Tu torre va a f8 y da jaque. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "f8"
              ]
            }
          ]
        },
        {
          "san": "Rf3 Kd4",
          "di": "Tu torre va a f3. Es la única que salva. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "f8",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Rb3 Kc4",
          "di": "Tu torre va a b3. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Rf3 Kb4",
          "di": "Tu torre va a f3. El rey rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Rf4+ Kb3",
          "di": "Tu torre va a f4 y da jaque. Es la única que salva. El rey rival va a b3.",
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
          "san": "Rf3+ Kb2",
          "di": "Tu torre va a f3 y da jaque. Es la única que salva. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Rf2+ Kb3",
          "di": "Tu torre va a f2 y da jaque. Es la única que salva. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Rf3+ Kc4",
          "di": "Tu torre va a f3 y da jaque. Es la única que salva. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Rf4+ Kd5",
          "di": "Tu torre va a f4 y da jaque. El rey rival va a d5. Espera atacando el peón; cuando avance, ponte detrás.",
          "hacer": [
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
      "tipo": "partida",
      "id": "f66-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "R7/6k1/8/8/8/p7/5K2/r7 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
