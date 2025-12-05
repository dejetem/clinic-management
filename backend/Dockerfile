# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy solution and project files
COPY PluralHealth.sln ./
COPY src/PluralHealth.Domain/PluralHealth.Domain.csproj src/PluralHealth.Domain/
COPY src/PluralHealth.Application/PluralHealth.Application.csproj src/PluralHealth.Application/
COPY src/PluralHealth.Infrastructure/PluralHealth.Infrastructure.csproj src/PluralHealth.Infrastructure/
COPY src/PluralHealth.API/PluralHealth.API.csproj src/PluralHealth.API/

# Restore dependencies
RUN dotnet restore

# Copy the rest of the source code
COPY . .

# Build and Publish
WORKDIR /src/src/PluralHealth.API
RUN dotnet publish -c Release -o /app/publish

# Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "PluralHealth.API.dll"]
