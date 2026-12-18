
# Build aşaması
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY ["TaskFlow.Server/TaskFlow.Server.csproj", "TaskFlow.Server/"]

RUN dotnet restore "TaskFlow.Server/TaskFlow.Server.csproj"

COPY . .

WORKDIR /src/TaskFlow.Server

RUN dotnet publish "TaskFlow.Server.csproj" \
    -c Release \
    -o /app/publish \
    -p:DockerBuild=true \
    --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 8080

ENV ASPNETCORE_URLS=http://+:8080

ENTRYPOINT ["dotnet", "TaskFlow.Server.dll"]