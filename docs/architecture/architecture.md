```mermaid
architecture-beta
    group api(cloud)[System Architecture]

    service user(mdi:account)[User] in api
    service webServer(mdi:web)[Web Server] in api
    service dns(mdi:dns)[DNS] in api

    user:B <--> T:webServer
    user:R <--> L:dns
```
