-- Catálogo central de criaturas do Monster World.
-- Os valores aqui são dados compartilhados; decisões de batalha ficam no servidor.

local MonsterCatalog = {
    Embercub = {
        DisplayName = "Embercub",
        Element = "Flame",
        Description = "Uma pequena criatura que guarda calor nas marcas de suas patas.",
        BaseStats = {
            Health = 42,
            Attack = 13,
            Defense = 9,
            Speed = 12,
        },
        Skills = { "SparkPounce", "WarmGuard" },
        EvolvesAt = 16,
    },

    Mossling = {
        DisplayName = "Mossling",
        Element = "Nature",
        Description = "Uma criatura tranquila que cresce melhor em florestas úmidas.",
        BaseStats = {
            Health = 50,
            Attack = 10,
            Defense = 13,
            Speed = 8,
        },
        Skills = { "LeafTap", "RootShield" },
        EvolvesAt = 16,
    },

    Aquaff = {
        DisplayName = "Aquaff",
        Element = "Water",
        Description = "Uma criatura curiosa que desliza por rios e pequenas lagoas.",
        BaseStats = {
            Health = 46,
            Attack = 11,
            Defense = 10,
            Speed = 11,
        },
        Skills = { "BubbleJet", "TideBump" },
        EvolvesAt = 16,
    },
    Stonekin = {
        DisplayName = "Stonekin",
        Element = "Earth",
        Description = "Uma criatura resistente que protege os caminhos rochosos.",
        BaseStats = { Health = 58, Attack = 9, Defense = 16, Speed = 5 },
        Skills = { "PebbleRoll", "StoneShell" },
        EvolvesAt = 18,
    },

    Voltkit = {
        DisplayName = "Voltkit",
        Element = "Electric",
        Description = "Uma criatura veloz que acumula energia nas orelhas.",
        BaseStats = { Health = 38, Attack = 14, Defense = 7, Speed = 17 },
        Skills = { "StaticDash", "SparkTail" },
        EvolvesAt = 18,
    },

    Glimmerfin = {
        DisplayName = "Glimmerfin",
        Element = "Water",
        Description = "Uma criatura brilhante que vive em lagos tranquilos.",
        BaseStats = { Health = 44, Attack = 12, Defense = 9, Speed = 14 },
        Skills = { "ShimmerWave", "FinSlash" },
        EvolvesAt = 18,
    },
}

return MonsterCatalog
