# Simulate CPU stress and HTTP traffic against Cats vs Dogs for Q2.b alert & dashboard verification
Write-Host "Sending HTTP votes and CPU stress bursts to http://localhost:3000 ..."
1..15 | ForEach-Object {
    Invoke-RestMethod -Uri "http://localhost:3000/api/vote" -Method Post -ContentType "application/json" -Body '{"pet":"cats"}' | Out-Null
    Invoke-RestMethod -Uri "http://localhost:3000/api/simulate/cpu?ms=3000" -Method Get | Out-Null
    Write-Host "Burst $_ completed"
}
Write-Host "To simulate application outage (CatsVsDogsAppDown alert), run: docker stop cats-vs-dogs-app"
