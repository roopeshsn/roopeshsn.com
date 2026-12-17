---
title: Docker Networking 101
createdAt: 2026-08-24
updatedAt: 2026-08-24
category: docker
summary: Docker Networking 101
tags: docker
author: Roopesh Saravanan
image: none
---

# Docker Networking 101

A container require an ip address so that it can communicate with the host and other containers. To facilitate it by default Docker will place all the containers in the same bridge network, meaning that all the containers will be in the same subnet.


```
r.saravanan@K3MQ4XC0XG ~ % docker network inspect bridge
[
    {
        "Name": "bridge",
        "Id": "02dc13c00a931248d7329dbe15a599d77a6f24a5c6a37175f90c2580d886057a",
        "Created": "2026-08-18T03:43:32.514583708Z",
        "Scope": "local",
        "Driver": "bridge",
        "EnableIPv4": true,
        "EnableIPv6": false,
        "IPAM": {
            "Driver": "default",
            "Options": null,
            "Config": [
                {
                    "Subnet": "172.17.0.0/16",
                    "Gateway": "172.17.0.1"
                }
            ]
        },
        "Internal": false,
        "Attachable": false,
        "Ingress": false,
        "ConfigFrom": {
            "Network": ""
        },
        "ConfigOnly": false,
        "Options": {
            "com.docker.network.bridge.default_bridge": "true",
            "com.docker.network.bridge.enable_icc": "true",
            "com.docker.network.bridge.enable_ip_masquerade": "true",
            "com.docker.network.bridge.host_binding_ipv4": "0.0.0.0",
            "com.docker.network.bridge.name": "docker0",
            "com.docker.network.driver.mtu": "65535"
        },
        "Labels": {},
        "Containers": {},
        "Status": {
            "IPAM": {
                "Subnets": {
                    "172.17.0.0/16": {
                        "IPsInUse": 3,
                        "DynamicIPsAvailable": 65533
                    }
                }
            }
        }
    }
]
```

User-defined bridge networks is also possible. For example, we can create two bridge networks bridge_1, bridge_2 and defined a subnet. A group of containers that are attached to bridge_1 network will not able to communicate with a group of containers that are attached to bridge_2 network as they are in different subnet or broadcast domain.

Below are the docker network types:

1. Bridge
2. Host
3. None
4. Overlay
5. IPVLAN
6. MACVLAN