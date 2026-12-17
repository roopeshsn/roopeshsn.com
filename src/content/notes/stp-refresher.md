---
title: STP Refresher
createdAt: 2026-08-23
updatedAt: 2026-08-23
category: stp
summary: STP Refresher
tags: stp, switching
author: Roopesh Saravanan
image: none
---

# STP Refresher

STP - Spanning Tree Protocol

- A loop-prevention mechanism
- Detect loops by considering one switch as a reference point - Root Bridge (RB)
- Lowest Bridge ID (BID) is elected as the RB

Port Roles:
- Root Port
- Designated Port
- Blocking Port

Port States:
- Disabled
- Listening
- Learning
- Blocking
- Forwarding
- Broken

RP Election:
- Cost
- Sender's BID
- Sender's Port ID
- Local Port ID

Timers:
- Hello Tier
- Forward Delay (Listening + Learning which is 30s, 15s each)
- Max-age

## Drawbacks in STP

- Forward delay, which is 30s
- Under utilization of available bandwidth
- Slow convergence time which is 50S
- TCN - Unknown Unicast Flooding

### TC in legacy STP

- Switch that detects a link status change will send BPDU from it's RP
- Upstream switch will send an ACK
- RB will set TC flas and flooded to all

## RSTP

- Faster convergence, Proposal and Agreement
- TC won't be triggered if a port moves to blocking state
- All bridges send and receive BPDUs
- New port roles - alternate and backup
- New port types - P2P, P2P Edge
- Also backward compatible
