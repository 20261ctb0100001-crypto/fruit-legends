local Players=game:GetService("Players")
local ReplicatedStorage=game:GetService("ReplicatedStorage")
local player=Players.LocalPlayer
local remotes=ReplicatedStorage:WaitForChild("MonsterWorldRemotes")
local gui=Instance.new("ScreenGui")
gui.Name,gui.ResetOnSpawn="MonsterWorldUI",false
gui.Parent=player:WaitForChild("PlayerGui")

local panel=Instance.new("Frame")
panel.Size=UDim2.new(0,330,0,360)
panel.Position=UDim2.new(0,14,0,14)
panel.BackgroundColor3=Color3.fromRGB(27,31,48)
panel.BackgroundTransparency=0.08
panel.Parent=gui
Instance.new("UICorner",panel).CornerRadius=UDim.new(0,14)

local function label(name,text,y,h,size)
    local l=Instance.new("TextLabel")
    l.Name,l.Text=name,text
    l.Position=UDim2.new(0,12,0,y)
    l.Size=UDim2.new(1,-24,0,h)
    l.BackgroundTransparency=1
    l.TextColor3=Color3.fromRGB(245,245,255)
    l.Font=Enum.Font.Gotham
    l.TextSize=size or 14
    l.TextWrapped=true
    l.Parent=panel
    return l
end
local function button(name,text,x,y,callback)
    local b=Instance.new("TextButton")
    b.Name,b.Text=name,text
    b.Position=UDim2.new(0,x,0,y)
    b.Size=UDim2.new(0,145,0,38)
    b.BackgroundColor3=Color3.fromRGB(105,83,166)
    b.TextColor3=Color3.new(1,1,1)
    b.Font,b.TextSize=Enum.Font.GothamBold,13
    b.Parent=panel
    Instance.new("UICorner",b).CornerRadius=UDim.new(0,9)
    b.Activated:Connect(callback)
    return b
end

label("Title","MONSTER WORLD",8,32,22).Font=Enum.Font.GothamBold
local status=label("Status","Escolha seu primeiro companheiro!",44,44,14)
local teamInfo=label("TeamInfo","Equipe: vazia",92,72,13)
local coins=label("Coins","Moedas: 20",165,24,14)
label("ChooseTitle","ESCOLHA SEU INICIAL",194,24,13).Font=Enum.Font.GothamBold
local starters={
 button("Embercub","Embercub • Fogo",12,222,function() remotes.RequestStarter:FireServer("Embercub") end),
 button("Mossling","Mossling • Natureza",170,222,function() remotes.RequestStarter:FireServer("Mossling") end),
 button("Aquaff","Aquaff • Água",12,266,function() remotes.RequestStarter:FireServer("Aquaff") end)
}
button("Explore","Explorar rota",170,266,function() remotes.RequestExplore:FireServer() end)
button("Attack","Atacar",12,310,function() remotes.RequestBattleAction:FireServer("Attack") end)
button("Capture","Tentar capturar",170,310,function() remotes.RequestCapture:FireServer() end)

remotes.StateUpdated.OnClientEvent:Connect(function(state)
    if typeof(state)~="table" then return end
    status.Text=state.Message or "Explore o mundo!"
    coins.Text="Moedas: "..tostring(state.Coins or 0)
    local rows={}
    for i,m in ipairs(state.Team or {}) do
        table.insert(rows,i..". "..m.Name.." Nv."..m.Level.." | HP "..m.Health.."/"..m.MaxHealth)
    end
    if state.Encounter then
        local m=state.Encounter
        table.insert(rows,"Selvagem: "..m.Name.." Nv."..m.Level.." | HP "..m.Health.."/"..m.MaxHealth)
    end
    teamInfo.Text=#rows>0 and table.concat(rows,"\n") or "Equipe: vazia"
    for _,b in ipairs(starters) do b.Visible=not state.HasStarter end
end)
remotes.RequestTeam:FireServer()
