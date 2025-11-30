#!/bin/sh
set -e

# Your custom startup logic
echo "$PRIVATE_KEY" > /app/cloudfront-private-key.pem
chmod 600 /app/cloudfront-private-key.pem

# Start ASP.NET Core
exec dotnet FinTrack.Education.dll
