-- Ponto de entrada da interface do jogador.
-- A interface completa será construída em etapas e os dados importantes
-- sempre serão confirmados pelo servidor.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local player = Players.LocalPlayer
local remotes = ReplicatedStorage:WaitForChild("MonsterWorldRemotes")
local stateUpdated = remotes:WaitForChild("StateUpdated")

stateUpdated.OnClientEvent:Connect(function(message)
    if typeof(message) == "string" then
        print("[Monster World] " .. message)
    end
end)

print("[Monster World] Cliente iniciado para " .. player.Name .. ".")
