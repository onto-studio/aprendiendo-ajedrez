// Final 36: Alfiles iguales: defensa de frente. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f36",
  "numero": 36,
  "titulo": "Alfiles iguales: defensa de frente",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles iguales: defensa de frente",
      "texto": "El rey y el alfil pueden frenar al peón mirándolo de frente.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/7b/2B5/8/5pk1/2K5/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón quiere coronar en f1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f4",
                "f1"
              ]
            },
            {
              "marcar": [
                "f1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Tu rey camina hasta ponerse delante: d2, e1, f1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d2",
                "e1",
                "f1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Si el peón llega a f3, cómelo con el alfil: con un alfil solo no te ganan.",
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
                "f3"
              ]
            },
            {
              "marcar": [
                "f3"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: lleva tu rey delante del peón y sacrifica el alfil si hace falta.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c3",
                "d2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f36-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2B5/5b2/5p2/6k1/8/4K3 w - - 4 3",
        "objetivo": "llega",
        "pieza": "e1",
        "destino": "f1",
        "solucion": [
          "e1f1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f1.",
        "pistas": {
          "no-cumple-objetivo": "Lleva tu rey delante del peón y sacrifica el alfil si hace falta.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f36-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2B5/5b2/8/5pk1/8/5K2 w - - 0 4",
        "objetivo": "llega",
        "pieza": "c6",
        "destino": "f3",
        "solucion": [
          "c6f3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil come en f3.",
        "pistas": {
          "no-cumple-objetivo": "Lleva tu rey delante del peón y sacrifica el alfil si hace falta.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f36-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/7b/2B5/8/5pk1/2K5/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd2 Kg3",
          "di": "Tu rey va a d2. El rey rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "d2"
              ]
            }
          ]
        },
        {
          "san": "Ke1 Bf5",
          "di": "Tu rey va a e1. El alfil rival va a f5.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kf1 f3",
          "di": "Tu rey va a f1. Es la única que salva. El peón rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Bxf3",
          "di": "Tu alfil come en f3. Es la única que salva. Lleva tu rey delante del peón y sacrifica el alfil si hace falta.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f36-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/7b/2B5/8/5pk1/2K5/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
