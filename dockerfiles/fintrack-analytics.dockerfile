FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ../resources/fintrack-projects/fintrackdotnet/FinTrack.Analytics/FinTrack.Analytics.csproj FinTrack.Analytics/
COPY ../resources/fintrack-projects/fintrackdotnet/FinTrack.Database/FinTrack.Database.csproj FinTrack.Database/
COPY ../resources/fintrack-projects/fintrackdotnet/FinTrack.Model/FinTrack.Model.csproj FinTrack.Model/

RUN dotnet restore FinTrack.Analytics/FinTrack.Analytics.csproj

COPY ../resources/fintrack-projects/fintrackdotnet/ ./

WORKDIR "/src/FinTrack.Analytics"
RUN dotnet build "FinTrack.Analytics.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "FinTrack.Analytics.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "FinTrack.Analytics.dll"]