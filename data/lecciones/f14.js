// Final 14: Mate de rey y caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f14",
  "numero": 14,
  "titulo": "Mate de rey y caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Mate de rey y caballo",
      "texto": "Si el rey rival está encerrado delante de su peón, un caballo puede dar mate.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/8/p7/2K1N3/k7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su rey está en la esquina, delante de su propio peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "a3",
                "a1"
              ]
            }
          ]
        },
        {
          "di": "Tu rey en c2 le quita b1 y b2.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b1",
                "b2"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Caballo a c1; si el peón avanza, jaque mate en b3.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e2",
                "c1"
              ]
            },
            {
              "mover": [
                "a3",
                "a2"
              ]
            },
            {
              "mover": [
                "c1",
                "b3"
              ]
            },
            {
              "flecha": [
                "b3",
                "a1"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: no te apures en comer el peón: encierra y remata.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e2",
                "c1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f14-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/8/p1K5/k1N5 w - - 0 2",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "b3",
        "solucion": [
          "c1b3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a b3 y es jaque mate.",
        "pistas": {
          "no-cumple-objetivo": "No te apures en comer el peón: encierra y remata.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "partida",
      "id": "f14-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/8/p7/2K1N3/k7 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
