-- Inicialização do servidor do Monster World.
-- O servidor cria os RemoteEvents usados pelo cliente.
-- Regras de captura, batalha, trocas e recompensas serão validadas no servidor.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remotesFolder = ReplicatedStorage:FindFirstChild("MonsterWorldRemotes")
if not remotesFolder then
    remotesFolder = Instance.new("Folder")
    remotesFolder.Name = "MonsterWorldRemotes"
    remotesFolder.Parent = ReplicatedStorage
end

local remoteNames = {
    "RequestStarter",
    "RequestTeam",
    "RequestBattleAction",
    "RequestCapture",
    "StateUpdated",
}

for _, remoteName in ipairs(remoteNames) do
    if not remotesFolder:FindFirstChild(remoteName) then
        local remote = Instance.new("RemoteEvent")
        remote.Name = remoteName
        remote.Parent = remotesFolder
    end
end

print("[Monster World] Servidor inicializado.")
