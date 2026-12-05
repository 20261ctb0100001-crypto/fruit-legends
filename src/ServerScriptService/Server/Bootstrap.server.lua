local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Catalog = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("MonsterCatalog"))

local remotes = ReplicatedStorage:FindFirstChild("MonsterWorldRemotes") or Instance.new("Folder")
remotes.Name = "MonsterWorldRemotes"
remotes.Parent = ReplicatedStorage

local function remote(name)
    local item = remotes:FindFirstChild(name) or Instance.new("RemoteEvent")
    item.Name = name
    item.Parent = remotes
    return item
end

local choose = remote("RequestStarter")
local teamRequest = remote("RequestTeam")
local explore = remote("RequestExplore")
local action = remote("RequestBattleAction")
local capture = remote("RequestCapture")
local updated = remote("StateUpdated")

local profiles, encounters = {}, {}
local rng = Random.new()

local function createMonster(id, level)
    local d = Catalog[id]
    local s = d.BaseStats
    local hp = s.Health + (level - 1) * 4
    return {Id=id, Name=d.DisplayName, Element=d.Element, Level=level, XP=0,
        Health=hp, MaxHealth=hp, Attack=s.Attack+level-1,
        Defense=s.Defense+math.floor((level-1)/2), Speed=s.Speed}
end

local function send(player, message)
    local p = profiles[player]
    if not p then return end
    if message then p.Message = message end
    updated:FireClient(player, {Team=p.Team, Coins=p.Coins, Message=p.Message,
        Encounter=encounters[player], HasStarter=#p.Team>0})
end

local function makePart(parent, name, size, pos, color, material)
    local part = Instance.new("Part")
    part.Name, part.Size, part.Position = name, size, pos
    part.Anchored, part.Color = true, color
    part.Material = material or Enum.Material.Grass
    part.TopSurface, part.BottomSurface = Enum.SurfaceType.Smooth, Enum.SurfaceType.Smooth
    part.Parent = parent
    return part
end

local function buildMap()
    if workspace:FindFirstChild("MonsterWorldMap") then return end
    local map = Instance.new("Folder")
    map.Name, map.Parent = "MonsterWorldMap", workspace
    makePart(map,"Island",Vector3.new(260,8,260),Vector3.new(0,-5,0),Color3.fromRGB(83,145,83))
    makePart(map,"VilaAurora",Vector3.new(76,1,66),Vector3.new(0,0,0),Color3.fromRGB(190,177,143),Enum.Material.Cobblestone)
    makePart(map,"RotaVerde",Vector3.new(24,1,116),Vector3.new(0,0,-88),Color3.fromRGB(190,166,112),Enum.Material.Ground)
    makePart(map,"Lago",Vector3.new(34,1,26),Vector3.new(70,0,-75),Color3.fromRGB(55,145,205),Enum.Material.Glass)
    makePart(map,"Clareira",Vector3.new(76,1,64),Vector3.new(-72,0,-84),Color3.fromRGB(72,126,72))
    for i=1,18 do
        local x,z=rng:NextNumber(-118,118),rng:NextNumber(-118,118)
        if math.abs(x)>22 or z>45 then
            local trunk=makePart(map,"Tronco",Vector3.new(3,11,3),Vector3.new(x,5,z),Color3.fromRGB(103,72,45),Enum.Material.Wood)
            local crown=Instance.new("Part")
            crown.Name,crown.Shape,crown.Size="Copa",Enum.PartType.Ball,Vector3.new(13,13,13)
            crown.Position=trunk.Position+Vector3.new(0,9,0)
            crown.Anchored,crown.Color=true,Color3.fromRGB(42,116,65)
            crown.Parent=map
        end
    end
    local spawn=Instance.new("SpawnLocation")
    spawn.Name,spawn.Size,spawn.Position="VilaSpawn",Vector3.new(10,1,10),Vector3.new(0,2,24)
    spawn.Anchored,spawn.Neutral=true,true
    spawn.Parent=map
end

choose.OnServerEvent:Connect(function(player,id)
    local p=profiles[player]
    if not p or #p.Team>0 then return end
    if id~="Embercub" and id~="Mossling" and id~="Aquaff" then return end
    table.insert(p.Team,createMonster(id,5))
    send(player,"Seu primeiro companheiro está pronto! Explore a Rota Verde.")
end)

teamRequest.OnServerEvent:Connect(function(player) send(player) end)

explore.OnServerEvent:Connect(function(player)
    local p=profiles[player]
    if not p or #p.Team==0 then send(player,"Escolha um companheiro primeiro."); return end
    if encounters[player] then send(player,"Você já encontrou uma criatura selvagem!"); return end
    local choices={"Embercub","Mossling","Aquaff","Stonekin","Voltkit","Glimmerfin"}
    encounters[player]=createMonster(choices[rng:NextInteger(1,#choices)],rng:NextInteger(2,4))
    send(player,"Uma criatura selvagem apareceu!")
end)

action.OnServerEvent:Connect(function(player,kind)
    local p,wild=profiles[player],encounters[player]
    local ally=p and p.Team[1]
    if not p or not wild or not ally or kind~="Attack" or ally.Health<=0 then return end
    local dealt=math.max(2,ally.Attack-math.floor(wild.Defense*0.45))
    wild.Health=math.max(0,wild.Health-dealt)
    if wild.Health<=0 then
        ally.XP=ally.XP+12
        p.Coins=p.Coins+8
        if ally.XP>=ally.Level*10 then
            ally.XP=ally.XP-ally.Level*10
            ally.Level=ally.Level+1
            ally.MaxHealth=ally.MaxHealth+4
            ally.Health=math.min(ally.MaxHealth,ally.Health+4)
            ally.Attack=ally.Attack+1
            send(player,ally.Name.." subiu para o nível "..ally.Level.."!")
        else send(player,"Vitória! +12 XP e +8 moedas.") end
        encounters[player]=nil
        send(player)
    else
        local received=math.max(1,wild.Attack-math.floor(ally.Defense*0.35))
        ally.Health=math.max(0,ally.Health-received)
        send(player,"Você causou "..dealt.." de dano e recebeu "..received..".")
    end
end)

capture.OnServerEvent:Connect(function(player)
    local p,wild=profiles[player],encounters[player]
    if not p or not wild then return end
    if #p.Team>=4 then send(player,"Equipe cheia: limite de 4 criaturas neste protótipo."); return end
    if wild.Health>wild.MaxHealth*0.45 then send(player,"Enfraqueça a criatura antes de tentar capturá-la."); return end
    if rng:NextNumber()<=0.72 then
        table.insert(p.Team,wild)
        encounters[player]=nil
        send(player,wild.Name.." foi capturado e entrou na equipe!")
    else send(player,"A criatura escapou. Tente novamente.") end
end)

Players.PlayerAdded:Connect(function(player)
    profiles[player]={Team={},Coins=20,Message="Bem-vindo a Vila Aurora!"}
    send(player)
end)
Players.PlayerRemoving:Connect(function(player)
    profiles[player],encounters[player]=nil,nil
end)

buildMap()
print("[Monster World] Vila Aurora e Rota Verde carregadas.")
